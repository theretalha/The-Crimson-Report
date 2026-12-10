"""Offline self-test for the two-voice narration (DIRECTOR-NOTES 72). Run from studio/: python3 tools/test_voices.py"""
import importlib.util, json, pathlib, sys, tempfile
HERE = pathlib.Path(__file__).resolve().parent; STUDIO = HERE.parent
sys.path.insert(0, str(HERE))
import voices as V
import align_ep as AE
spec = importlib.util.spec_from_file_location('director', HERE / 'director.py'); D = importlib.util.module_from_spec(spec); spec.loader.exec_module(D)
rules = json.load(open(STUDIO / 'director/reuse-rules.json', encoding='utf-8'))

assert V.split('Q: Wait. The chips never left Malaysia?') == ('q', 'Wait. The chips never left Malaysia?')
assert V.split('q :  why?') == ('q', 'why?')
assert V.split('Quietly, the chips moved.') == ('n', 'Quietly, the chips moved.')

narr = ('Style box\n[CHAPTER 0 - ONE]\nChina is moving billions away from Nvidia.\nQ: Wait. Why would they leave the best chips?\n'
        'Because Washington closed the rented-server route.\n[CHAPTER 1 - TWO]\nThe servers sat in Malaysia.\n'
        'Q: So the US intelligence report says she was a spy, and 400,000 chips moved, and nobody saw anything at all there?\n')
tmp = pathlib.Path(tempfile.mkdtemp()); (tmp / 'n.txt').write_text(narr, encoding='utf-8')
L = D.load_lines(str(tmp / 'n.txt'))
assert [l['voice'] for l in L] == ['n', 'q', 'n', 'n', 'q'], L
assert L[1]['text'] == 'Wait. Why would they leave the best chips?'
E, W = V.check(L, rules, [0, 4, 7, 60, 64])
assert not any(e.startswith('L1:') for e in E), E                       # a good Q line passes
assert any('L4:' in e and 'words' in e for e in E), E                   # too long
assert any('L4:' in e and 'allegation' in e for e in E), E              # allegation in a Q line
assert any('L4:' in e and 'followed by a narrator line' in e for e in E), E   # last line, no answer
assert any('L4:' in w and 'number' in w for w in W), W
E0, _ = V.check([{'chapter': 'A', 'text': 'Why?', 'voice': 'q'}, {'chapter': 'A', 'text': 'Because.', 'voice': 'n'}], rules)
assert any(e.startswith('L0:') and 'opens on the narrator' in e for e in E0), E0

# two-speaker paste text: narrator lines grouped (max 4 per paragraph), each Q line its own Listener turn
txt = V.tts_chapter(['One.', 'Two.', 'Three.', 'Four.', 'Five.', 'Q: Why?', 'Six.'])
assert txt == 'Narrator: One. Two. Three. Four.\n\nNarrator: Five.\n\nListener: Why?\n\nNarrator: Six.\n', txt

# timing gets voice marks only for two-voice scripts
res = [{'text': l['text'], 'start': 0, 'speechEnd': 1, 'next': 1} for l in L]
assert [r.get('voice') for r in AE.tag_voices(res, L)] == ['n', 'q', 'n', 'n', 'q']
one = [{'chapter': 'A', 'text': 'x', 'voice': 'n'}]; r1 = [{'text': 'x'}]
assert 'voice' not in AE.tag_voices(r1, one)[0]

# shot list: a Q line needs a question cue on screen (R-QCUE)
lex = json.load(open(STUDIO / 'director/lexicon.json', encoding='utf-8')); props = json.load(open(STUDIO / 'director/props.json', encoding='utf-8'))
lines2 = L[:3]
sl_bad = '### L0\nSEE: money moves\nPROP: money [built]\n### L1\nSEE: a chip on a desk\nPROP: money [built]\n### L2\nSEE: servers\nPROP: money [built]\n'
sl_good = sl_bad.replace('SEE: a chip on a desk', "SEE: host listens, a '?' tag pops in")
(tmp / 'bad.md').write_text(sl_bad, encoding='utf-8'); (tmp / 'good.md').write_text(sl_good, encoding='utf-8')
bad = D.check_shotlist(str(tmp / 'bad.md'), lines2, lex, props, rules, {})
good = D.check_shotlist(str(tmp / 'good.md'), lines2, lex, props, rules, {})
assert any(i['rule'] == 'R-QCUE' and i['line'] == 1 for i in bad), bad
assert not any(i['rule'] == 'R-QCUE' for i in good), good
print('two-voice self-test: OK')
