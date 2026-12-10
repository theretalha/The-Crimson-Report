"""Attribute once, then tell it straight (DIRECTOR-NOTES 71, Dec 10, 2026).

Shared by director.py (shot list) and script_lint.py (narration). Per chapter, each allegation family
(spy, affair, smuggling ...) must be attributed in the line where it first appears ("American intelligence
believes", "the New York Times reported"). Later lines of the same chapter may continue that allegation
without repeating the hedge. A line that states an unproven allegation about a person as a fact
("she was a Chinese spy") is always an error unless the attribution is in that same line.

status per line: None (no allegation) | 'first' (attributed here: shows the one on-screen source tag)
| 'ok' (attributed again) | 'carried' (attributed earlier in the chapter) | 'missing' | 'fact'
"""
import re


def family(word):
    return word.lower()[:5]


def statuses(lines, rules):
    allege = re.compile(rules['allegation_re'], re.I)
    hedge = re.compile(rules['hedge_re'], re.I)
    fact = re.compile(rules['fact_claim_re'], re.I) if rules.get('fact_claim_re') else None
    out, chapter, attributed = [], object(), set()
    for ln in lines:
        text = re.sub(r'<[^>]+>', ' ', ln['text'])
        if ln.get('chapter') != chapter:
            chapter, attributed = ln.get('chapter'), set()
        hits = {family(m.group(0)) for m in allege.finditer(text)}
        hedged = bool(hedge.search(text))
        if fact and fact.search(text) and not hedged:
            out.append(('fact', fact.search(text).group(0))); continue
        if not hits:
            out.append((None, None)); continue
        word = allege.search(text).group(0)
        if hedged:
            new = hits - attributed
            attributed |= hits
            out.append(('first' if new else 'ok', word))
        elif hits <= attributed:
            out.append(('carried', word))
        else:
            out.append(('missing', word))
    return out
