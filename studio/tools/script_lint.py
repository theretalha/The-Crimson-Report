#!/usr/bin/env python3
"""Retention linter for a Crimson Forecast narration script (AGENTS.md stage 1; skill: .claude/skills/crimson-retention).

  python3 tools/script_lint.py ../episodes/004-slug [--timing src/data/ep004-timing.json] [--strict-warn]

Reads <episode>/narration-tts.txt and <episode>/retention-map.md. Exit 1 on any ERROR.
Checks: sentence length (8-15 avg, hard cap 22), contractions, banned abstract phrases, picture-word coverage (every line drawable),
TTS tags (only those in TTS-TAGS.md, none of the laughing/shouting ones, density), no dot-tricks, allegations attributed once per chapter and never stated as fact (DIRECTOR-NOTES 71), and the OPEN/CLOSE
loop map (an open loop at least every 90 s, every loop paid off).

retention-map.md format, one per line (L = narration line number, 0-based, as in the shot list):
  L2  | OPEN  | Why were the boxes still sealed?
  L9  | CLOSE L2 | They were never meant to stay there.
  L9  | OPEN  | Who signed the order?
"""
import os as _os, sys as _sys
import sys as _sys, pathlib as _pl
_sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))
from hedge import statuses as hedge_statuses
import voices as VOICES
if _os.name == 'nt' and not _sys.flags.utf8_mode and __name__ == '__main__':   # Windows: default encoding is cp1252, our files are UTF-8
    _sys.exit(__import__('subprocess').call([_sys.executable, '-X', 'utf8', *_sys.argv]))
import argparse, collections, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
GOOD_TAGS = {'short pause', 'long pause', 'breath', 'heavy breath', 'exhales', 'gasp', 'pant', 'sigh', 'sighs', 'whispers', 'whispering', 'tsk', 'tut', 'throat-clearing', 'cough', 'hiss', 'groan', 'grunt', 'growl', 'grr', 'argh', 'sob', 'whimper', 'cry', 'yawn', 'sneeze', 'snort', 'snicker', 'giggle', 'laugh', 'laughter', 'cackle', 'guffaw', 'cheer', 'applause', 'shout', 'scream', 'shriek', 'yell'}
TONE_BREAKERS = {'laugh', 'laughter', 'cackle', 'guffaw', 'giggle', 'snicker', 'snort', 'cheer', 'applause', 'shout', 'scream', 'shriek', 'yell', 'cry', 'sob', 'whimper', 'yawn', 'sneeze'}
ABSTRACT = re.compile(r"\b(tensions? (?:escalat\w+|rose|mounted|grew)|situation (?:escalated|worsened|deteriorated)|pressure (?:mounted|grew|built)|concerns? (?:grew|mounted)|raised questions|sparked (?:outrage|concerns?|debate)|in the wake of|amid (?:growing|rising|mounting)|geopolitical landscape|unprecedented|pivotal|testament|underscor\w+|delve\w*|multifaceted|navigat\w+ (?:the|a) (?:complex|landscape)|it'?s worth noting|key players?|a complex web)\b", re.I)
CONTRACTION = re.compile(r"\b\w+(?:n't|'s|'re|'ll|'d|'ve|'m)\b", re.I)
EXPANDED = re.compile(r"\b(do not|does not|did not|cannot|can not|it is|they are|we are|that is|there is|would not|could not|have not|will not|he is|she is)\b", re.I)
WEAK_LIST = re.compile(r"(?:\band then\b|\bin addition\b|^(?:also|next)\b[,\s])", re.I)
MONTH_OR_YEAR = re.compile(r"\b(?:january|february|march|april|may|june|july|august|september|october|november|december|(?:19|20)\d\d)\b", re.I)
PROPER_ENTITY = re.compile(r"\b[A-Z][A-Za-z0-9.'-]{2,}\b")
WPS = 2.4   # spoken words per second (calm documentary voice)


def syllables(w):
    w = re.sub(r"[^a-z]", "", w.lower())
    if not w: return 0
    if len(w) <= 3: return 1
    w = re.sub(r"(?:[^laeiouy]es|ed|[^laeiouy]e)$", "", w)
    w = re.sub(r"^y", "", w)
    return max(1, len(re.findall(r"[aeiouy]{1,2}", w)))


def readability(sents):
    """-> (flesch_kincaid_grade, flesch_reading_ease)"""
    tw = sum(len(s) for s in sents) or 1
    ts = max(1, len(sents))
    syl = sum(syllables(w) for s in sents for w in s)
    asl, asw = tw / ts, syl / tw
    return round(0.39 * asl + 11.8 * asw - 15.59, 1), round(206.835 - 1.015 * asl - 84.6 * asw, 1)


def lines_of(path):
    chapter, out, started = '', [], False
    for raw in pathlib.Path(path).read_text(encoding='utf-8').splitlines():
        s = raw.strip()
        m = re.match(r'\[CHAPTER\s+(\d+)\s*[—-]\s*(.*)\]', s)
        if m: chapter, started = m.group(2), True; continue
        if started and s and re.match(r'^\[SOUNDBITE\s+[\w-]+\s*\]$', s, re.I): continue   # soundbite marker (tools/soundbites.py), not narration
        if started and s:
            voice, s = VOICES.split(s)   # `Q:` = the second voice (DIRECTOR-NOTES 72)
            out.append({'chapter': chapter, 'text': s, 'voice': voice})
    return out


def plain(t): return re.sub(r'<[^>]+>', ' ', t)
def words(t): return re.findall(r"[A-Za-z0-9$%'’-]+", plain(t))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('episode'); ap.add_argument('--timing'); ap.add_argument('--strict-warn', action='store_true')
    a = ap.parse_args()
    ep = pathlib.Path(a.episode)
    narr = ep / 'narration-tts.txt'
    if not narr.exists(): print(f'ERROR: {narr} not found'); sys.exit(1)
    lines = lines_of(narr)
    rules = json.load(open(ROOT / 'director/reuse-rules.json')); lex = json.load(open(ROOT / 'director/lexicon.json'))
    hs = hedge_statuses(lines, rules)   # attribute once per chapter, then tell it straight (DIRECTOR-NOTES 71)
    E, W = [], []
    if not lines: print('ERROR: no narration lines (need [CHAPTER n - NAME] markers)'); sys.exit(1)

    # time of each line start (real timing if given, else words / 2.4 per second + 0.5 s pause)
    if a.timing: T = [t['start'] for t in json.load(open(a.timing))]
    else:
        T, t = [], 0.0
        for ln in lines: T.append(t); t += len(words(ln['text'])) / WPS + 0.5
    total = T[-1] + len(words(lines[-1]['text'])) / WPS

    sent_lens, sent_words, tags_n, sents_n, contr_lines, expanded, pictureless, short = [], [], 0, 0, 0, 0, [], 0
    for i, ln in enumerate(lines):
        txt = ln['text']; pt = plain(txt)
        sents = [s for s in re.split(r'(?<=[.!?])\s+', pt.strip()) if words(s)]
        for s in sents:
            ws = words(s); n = len(ws); sent_lens.append(n); sent_words.append(ws); sents_n += 1
            if n > 22: E.append(f'L{i}: sentence has {n} words (hard cap 22): "{s[:70]}..."')
            if n <= 3: short += 1
            if WEAK_LIST.search(s.strip()): W.append(f'L{i}: weak list transition "{WEAK_LIST.search(s.strip()).group(0)}" — prefer causal link: "{s[:60]}"')
            if n > 18:
                ents = PROPER_ENTITY.findall(' '.join(s.split()[1:])) + MONTH_OR_YEAR.findall(s)
                if len(ents) >= 4: W.append(f'L{i}: dense fact stacking ({n} words, {len(ents)} entities/dates {ents[:5]}): split into 2 breaths')
        if ABSTRACT.search(pt): E.append(f'L{i}: abstract phrase "{ABSTRACT.search(pt).group(0)}": say what a camera would see (rule: physical action only)')
        if re.search(r'\.{3,}|…', txt): E.append(f'L{i}: dots used for a pause: use <short pause>/<long pause> from TTS-TAGS.md')
        if '—' in txt or ' - ' in txt: W.append(f'L{i}: dash in a spoken line (TTS reads it as nothing): use a full stop')
        for tg in re.findall(r'<([^>]+)>', txt):
            tags_n += 1
            if tg not in GOOD_TAGS: E.append(f'L{i}: unknown TTS tag <{tg}> (list: TTS-TAGS.md)')
            elif tg in TONE_BREAKERS: E.append(f'L{i}: <{tg}> breaks the serious documentary tone')
        if CONTRACTION.search(pt): contr_lines += 1
        if EXPANDED.search(pt): expanded += 1
        st, word = hs[i]
        if st == 'fact': E.append(f'L{i}: "{word}" states an unproven allegation as fact: say who claims it in this line (DIRECTOR-NOTES 71)')
        elif st == 'missing': E.append(f'L{i}: allegation "{word}" first appears in this chapter with no attribution: say who claims it (American intelligence believes / the Times reported ...)')
        hits = [e for e in lex['entries'] + lex.get('custom_entries', []) if re.search(e['re'], pt, re.I)]
        if not hits and len(words(pt)) > 4 and not re.search(r'\b(he|she|they|nobody|officials?|agents?|board|company|president|minister)\b', pt, re.I): pictureless.append(i)
    avg = sum(sent_lens) / max(1, len(sent_lens))
    if not 8 <= avg <= 15: W.append(f'average sentence is {avg:.1f} words (target 8-15)')
    if short / max(1, sents_n) > 0.25: W.append(f'{short} of {sents_n} sentences are 3 words or fewer: keep punch lines rare')
    if contr_lines / len(lines) < 0.3: W.append(f'only {contr_lines}/{len(lines)} lines use contractions (target 30%+): read it aloud, it sounds stiff')
    if expanded / len(lines) > 0.25: W.append(f'{expanded} lines use expanded forms (do not / it is): contract them')
    # cadence (DIRECTOR-NOTES 47): a short sentence (<= 5 words) in every window of 5, never 3 in a row of similar length (within 3 words)
    flat = [k for k in range(len(sent_lens) - 4) if min(sent_lens[k:k + 5]) > 5]
    if flat: W.append(f'cadence: {len(flat)} runs of 5 sentences with none of 5 words or fewer (first at sentence {flat[0]}): add a punch line (DIRECTOR-NOTES 47)')
    same = [k for k in range(len(sent_lens) - 2) if max(sent_lens[k:k + 3]) - min(sent_lens[k:k + 3]) <= 3 and min(sent_lens[k:k + 3]) > 5]
    if same: W.append(f'cadence: {len(same)} runs of 3 sentences of similar length (first at sentence {same[0]}): vary the rhythm (DIRECTOR-NOTES 47)')
    if tags_n / max(1, sents_n) > 0.5: W.append(f'{tags_n} tags for {sents_n} sentences: use about one tag per 2-3 sentences')
    if pictureless and len(pictureless) / len(lines) > 0.15: E.append(f'{len(pictureless)}/{len(lines)} lines name nothing a camera could see (lines {pictureless[:12]}): rewrite with a physical object or action')
    elif pictureless: W.append(f'lines with no picture-word: {pictureless[:12]}')

    # retention map: open loops
    rm = ep / 'retention-map.md'
    opens, closes = [], {}
    if not rm.exists(): E.append('retention-map.md is missing (L<n> | OPEN | question  /  L<n> | CLOSE L<m> | answer)')
    else:
        for raw in rm.read_text(encoding='utf-8').splitlines():
            m = re.match(r'^\s*L(\d+)\s*\|\s*(OPEN|CLOSE)(?:\s+L(\d+))?\s*\|', raw, re.I)
            if not m: continue
            n, kind, ref = int(m.group(1)), m.group(2).upper(), m.group(3)
            if n >= len(lines): E.append(f'retention-map: L{n} does not exist ({len(lines)} lines)'); continue
            if kind == 'OPEN': opens.append(n)
            elif ref is not None: closes[int(ref)] = n
        opens.sort()
        if not opens: E.append('retention-map.md has no OPEN loops')
        else:
            if T[opens[0]] > 25: E.append(f'first open loop at {T[opens[0]]:.0f} s (must be inside the first 25 s)')
            elif T[opens[0]] > 8: W.append(f'first open loop at {T[opens[0]]:.0f} s: put the paradox on line 1 or 2 (DIRECTOR-NOTES 28)')
            for x, y in zip(opens, opens[1:]):
                if T[y] - T[x] > 90: E.append(f'no new open loop between {T[x]:.0f} s and {T[y]:.0f} s ({T[y] - T[x]:.0f} s gap, max 90)')
            if total - T[opens[-1]] > 90: W.append(f'last open loop at {T[opens[-1]]:.0f} s, video ends {total:.0f} s: plant one more near the end')
            for o in opens[:-1]:
                if o not in closes: E.append(f'loop opened at L{o} is never paid off (add L<n> | CLOSE L{o} | ...)')
                elif closes[o] <= o: E.append(f'loop L{o} closes at L{closes[o]} (must be later)')

    fk, ease = readability(sent_words)
    if fk > 8.0: W.append(f'Flesch-Kincaid grade {fk} (> 8.0): simplify wording for spoken retention (target 4-7)')
    print(f'{ep.name}: {len(lines)} lines, ~{total / 60:.1f} min, avg {avg:.1f} words/sentence, FK grade {fk} (ease {ease}), contractions {contr_lines}/{len(lines)}, tags {tags_n}, open loops {len(opens)}, Q lines {sum(1 for ln in lines if ln.get("voice") == "q")}')
    qE, qW = VOICES.check(lines, rules, T)   # two-voice rules (DIRECTOR-NOTES 72)
    E += qE; W += qW
    nq = sum(1 for ln in lines if ln.get('voice') == 'q')
    if nq == 0 and total > 300: W.append('two voices: no Q: lines; long-form uses the Listener about every 45-90 s (DIRECTOR-NOTES 72)')
    for m in E: print('ERROR', m)
    for m in W: print('WARN ', m)
    if not E and not W: print('clean')
    sys.exit(1 if E or (W and a.strict_warn) else 0)


if __name__ == '__main__':
    main()
