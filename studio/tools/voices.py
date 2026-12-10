"""Two-voice narration (DIRECTOR-NOTES 72, Dec 10, 2026).

A narration line that starts with `Q:` is spoken by the second voice (the Listener): a short question or doubt the viewer
would have ("Q: Wait. The chips never left Malaysia?"). The main narrator (Charon) answers on the next line with a new fact.
Shared by director.py, script_lint.py, soundbites.py (TTS export), align_ep.py (timing) and mouth_env.py (host lip-sync).
"""
import re

Q = re.compile(r'^\s*Q\s*:\s*', re.I)
NARRATOR, LISTENER = 'Narrator', 'Listener'   # speaker names used in the Google AI Studio two-speaker script
Q_MAX_WORDS = 12


def split(line):
    """'Q: Wait, what?' -> ('q', 'Wait, what?'); anything else -> ('n', line)."""
    m = Q.match(line)
    return ('q', line[m.end():].strip()) if m else ('n', line)


def check(lines, rules, times=None):
    """lines: [{'chapter', 'text', 'voice'}]; times: start seconds per line (optional). Returns (errors, warnings)."""
    E, W = [], []
    allege = re.compile(rules['allegation_re'], re.I)
    qs = [i for i, ln in enumerate(lines) if ln.get('voice') == 'q']
    for i in qs:
        t = re.sub(r'<[^>]+>', ' ', lines[i]['text'])
        n = len(re.findall(r"[A-Za-z0-9$%'’-]+", t))
        if n > Q_MAX_WORDS: E.append(f'L{i}: Q line has {n} words (max {Q_MAX_WORDS}): the second voice asks, it does not explain')
        if allege.search(t): E.append(f'L{i}: Q line carries an allegation ("{allege.search(t).group(0)}"): allegations stay with the narrator, attributed (note 71)')
        if re.search(r'\d', t): W.append(f'L{i}: Q line has a number: facts belong to the narrator; the Listener only asks')
        if i + 1 >= len(lines) or lines[i + 1].get('voice') == 'q' or lines[i + 1].get('chapter') != lines[i].get('chapter'):
            E.append(f'L{i}: a Q line must be followed by a narrator line in the same chapter that answers it')
        if i == 0: E.append('L0: the episode opens on the narrator, not on the second voice (note 70: sentence 1 is the title promise)')
    if times and qs:
        gaps = [(times[b] - times[a], a) for a, b in zip(qs, qs[1:])]
        for g, a in gaps:
            if g < 30: W.append(f'L{a}: two Q lines only {g:.0f} s apart (aim for one every 45-90 s)')
    return E, W


SETUP = f"""TWO-VOICE SETUP for Google AI Studio (DIRECTOR-NOTES 72)
Generate speech -> switch to the TWO-SPEAKER (multi-speaker) mode.
  Speaker 1 name: {NARRATOR}   voice: Charon
  Speaker 2 name: {LISTENER}   voice: Puck (owner, Dec 10, 2026; the same on every episode and Short)
Paste each chNN.txt as it is (the "{NARRATOR}:" / "{LISTENER}:" labels stay in). One run per chapter, saved as ch00.wav, ch01.wav ...

Style instructions box:
{NARRATOR}: the Investigative Cinema narrator from TTS-TAGS.md (calm, grounded, confident storyteller revealing a consequential mystery to an intelligent friend; never a news anchor or a sensational YouTube narrator).
{LISTENER}: a curious, quietly suspenseful viewer who asks a short, genuinely puzzled question or doubt. Slow, deliberate pace with a small hesitation before the key word, as if sensing something is off. Low, hushed, intrigued, never theatrical, never mocking, never louder than the narrator. The narrator answers right after, unhurried.
"""


def tts_chapter(lines):
    """lines: raw narration lines of one chapter (Q: prefix kept). Two-speaker paste text: narrator lines grouped into
    paragraphs of up to 4 lines (AI Studio pauses at every line break), each Q line its own Listener turn."""
    out, para = [], []
    def flush():
        if para: out.append(f'{NARRATOR}: ' + ' '.join(para)); para.clear()
    for raw in lines:
        v, t = split(raw)
        if v == 'q':
            flush(); out.append(f'{LISTENER}: {t}')
        else:
            para.append(t)
            if len(para) >= 4: flush()
    flush()
    return '\n\n'.join(out) + '\n'
