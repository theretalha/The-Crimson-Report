#!/usr/bin/env python3
"""EP 004 (rebuild, owner-edited narration): ONE source for the scenes.

  python3 tools/gen_ep004.py        # writes src/data/ep004.ts, episodes/004-*/shot-list.md and custom-props.md

A scene (G) spans one or more consecutive narration lines (the owner's script has many 1-2 s lines; one picture per
breath would flash). Items appear on their narrated word `at` (searched in the joined caption). The shot list stays 1:1
with the narration: each line lists the props that land on it, plus any scene custom prop its custom-demand words need,
so director.py checks evidence per line (R-REUSE, R-NOCUSTOM) exactly as for any other episode.
"""
import importlib.util, json, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent; STUDIO = HERE.parent
EP = sorted((STUDIO.parent / 'episodes').glob('004-*'))[0]
spec = importlib.util.spec_from_file_location('director', HERE / 'director.py'); D = importlib.util.module_from_spec(spec); spec.loader.exec_module(D)
LEX = json.load(open(STUDIO / 'director/lexicon.json', encoding='utf-8'))
RULES = json.load(open(STUDIO / 'director/reuse-rules.json', encoding='utf-8'))
LINES = [l['text'] for l in D.load_lines(str(EP / 'narration-tts.txt'))]

# ---- custom props (must match src/props/custom/ep004/index.ts) ----------------------------------------------------
CUSTOM = {
    'magnet': ('magnets?|neodymium|praseodymium|dysprosium|terbium|samarium|rare[ -]earths?|metal', 'A grey NdFeB magnet block: field lines curl on, element chips pop in, heat glow, dashed "missing" state, rows of small magnets'),
    'rare-earth-mine': ('mines?|mining|mined|ore|minerals|Mountain Pass|rare[ -]earths?|dig', 'A terraced open-pit mine with a dump truck and ore piles; cut-away mixed-rock mode; site sign (MOUNTAIN PASS)'),
    'oxide-jars': ('oxides?|powders?|jars?|elements?|neodymium|praseodymium|dysprosium|terbium|samarium|separat\\w*|materials?|rare[ -]earths?', 'A shelf of labelled single-metal powder jars filling one by one; swinging price tags'),
    'separation-plant': ('separation|separat\\w*|processing|refin\\w*|chemical|chemistry|Lynas|infrastructure', 'A row of mixing tanks joined by pipes; mixed ore in, single-metal streams out; round counter'),
    'ev-motor': ('electric (?:cars?|motors?|vehicles?)|motors?|copper coils|cars?|Electricity|Movement', 'A cut-away electric motor: copper stator, magnet ring, spinning rotor; heat shimmer; optional car body'),
    'fighter-jet': ('fighter jets?|jets?|aircraft|weapons?|military', 'A stealth-style jet banking in with a contrail; magnets light up inside the fuselage'),
    'licence-form': ('licen[cs]es?|licen[cs]ing|approvals?|permission|paperwork|export controls?|export restrictions?|export-control', 'An export licence form typing on; stamp hovers or lands (APPROVED/WAITING); stacks; diagonal band (SUSPENDED)'),
    'car-factory': ('factor(?:y|ies)|production|Production lines?|automakers?|manufactur\\w*|car', 'A car assembly line: belt stops, lamp goes red; or supplier plants going dark'),
    'container-ship': ('shipments?|shipped|ships?|exports?|supply route|supplier', 'A container ship stacked with boxes; sails, shrinks its stack, ghost of a full load'),
    'pentagon': ('Pentagon|DFARS|Defense Federal|defense contractors?', 'The Pentagon from above drawn stroke by stroke; a rule page drops onto it'),
    'wind-turbine': ('wind turbines?', 'A three-blade wind turbine that spins up; the nacelle opens to show its magnet ring'),
}
BLACK = '#0A0A0A'; RED = '#C4151C'
def X(slug, x, y, at=0, **o): return {'p': f'ep004.{slug}', 'x': x, 'y': y, 'at': at, **o}
def TAG(text, x, y, at=0, **o): return {'p': 'tag', 'text': text, 'x': x, 'y': y, 'at': at, **o}
def BT(text, x, y, at=0): return TAG(text, x, y, at, color=BLACK)
def RIB(text, at=0, y=250): return {'p': 'ribbon', 'text': text, 'x': 1860, 'y': y, 'at': at}
def HEDGE(at=0): return RIB('ACCORDING TO REPORTS', at, 250)
def STAMP(text, x, y, at=0, size=90): return {'p': 'stamp', 'text': text, 'x': x, 'y': y, 'at': at, 'size': size}
def CAL(label, day, x, y, at=0, **o): return {'p': 'calendar', 'label': label, 'flips': day, 'x': x, 'y': y, 'at': at, **o}
def CARD(text, name, x, y, at=0, **o): return {'p': 'card', 'kind': 'text', 'text': text, 'name': name, 'x': x, 'y': y, 'at': at, **o}
def BIG(text, x, y, at=0, size=170, color=RED): return {'p': 'text', 'text': text, 'x': x, 'y': y, 'at': at, 'size': size, 'color': color}
def ARROW(x, y, x2, y2, at=0): return {'p': 'arrow', 'x': x, 'y': y, 'x2': x2, 'y2': y2, 'at': at}
def PH(src, name, role, x, y, at=0, **o): return {'p': 'card', 'kind': 'photo', 'src': src, 'name': name, 'role': role, 'x': x, 'y': y, 'at': at, **o}
def TRUMP(x, y, at=0, **o): return PH('photos/donald-trump.jpg', 'DONALD TRUMP', 'US PRESIDENT', x, y, at, **o)
def XI(x, y, at=0, **o): return PH('photos/xi-jinping-2019.jpg', 'XI JINPING', 'CHINA’S PRESIDENT', x, y, at, **o)
FLAGS = {'CN': 'flags/flag-china.svg', 'US': 'flags/flag-us.svg', 'JP': 'assets/ep004/flags/flag-japan.svg', 'EU': 'assets/ep004/flags/flag-europe.svg',
         'MY': 'assets/ep004/flags/flag-malaysia.svg', 'AU': 'assets/ep004/flags/flag-australia.svg'}
def FLAG(code, name, x, y, at=0, **o): return {'p': 'card', 'kind': 'photo', 'fit': 'meet', 'src': FLAGS[code], 'name': name, 'x': x, 'y': y, 'at': at, **o}
def VS(vals, nums, labels, then, **o): return {'p': 'compare', 'x': 960, 'y': 790, 'at': 0, 'then': then, 'vals': vals, 'nums': nums, 'labels': labels, **o}
def STOCK(name, label, nm, x, y, at=0, **o): return PH(f'assets/ep004/photos/stock-{name}.jpg', nm, label, x, y, at, **o)
CR_TX = 'Trump: White House portrait, public domain · Xi: Kremlin.ru, CC BY 4.0'

# (first line, last line, title, items, extra)
G = [
    # ---------------- 00 THE SWITCH
    (0, 0, 'JANUARY 1, 2027.', [CAL('JAN', 1, 520, 620, 0, s=1.3, sub='2027'), X('pentagon', 1320, 800, 'Pentagon', page='NEW RULE', pageAt=1.6, s=0.95), RIB('A NEW PENTAGON RULE', 'rule')], dict(mood='danger', source='DFARS 252.225-7052 (acquisition.gov); Federal Register 2024-11513')),
    (1, 1, 'MADE IN CHINA? OFF-LIMITS.', [X('magnet', 600, 780, 'Magnets', label='MINED OR REFINED IN CHINA'), STAMP('OFF-LIMITS', 1320, 600, 'off-limits', 90), TAG('COVERED DEFENSE PURCHASES', 1320, 380, 'defense')], dict(mood='danger', source='DFARS 252.225-7052; Federal Register 2024-11513')),
    (2, 2, 'NOT ENOUGH SUPPLY.', [FLAG('US', 'AMERICA', 620, 600, 0), TAG('ALTERNATIVE SUPPLY', 1320, 420, 'alternative'), STAMP('NOT ENOUGH', 1320, 620, 'enough', 90)], {}),
    (3, 4, 'NINE DAYS LATER.', [CAL('JAN', 1, 500, 620, 0, s=1.2, sub='US RULE'), CAL('JAN', 10, 1420, 620, 'Nine', s=1.2, sub='CHINA'), TAG('9 DAYS', 960, 380, 'Nine'), STAMP('SUSPENSION ENDS', 1420, 380, 'expire', 56)], dict(source='China MOFCOM/GAC announcement, Nov 9, 2026 (via S&P Global)')),
    (5, 8, 'TWO DEADLINES. ONE MAGNET.', [FLAG('US', '', 420, 560, 'Two deadlines', s=0.8), FLAG('CN', '', 1500, 560, 'governments', s=0.8), X('magnet', 960, 780, 'piece of metal', s=1.2), TAG('A MAGNET', 960, 330, 'A magnet.')], dict(mood='danger')),
    (9, 10, 'MAY 2025: A PREVIEW.', [X('car-factory', 1240, 800, 'Automakers', stopAt=2.0, label='AUTOMAKERS', stopTag='LINES DISRUPTED'), X('magnet', 520, 780, 'rare earths', s=0.65), RIB('MAY 2025', 'May'), BT('ANSWERS FROM BEIJING', 520, 380, 'answers')], dict(source='CBS News; Fortune (Ford, May 2025); Reuters; CLEPA, June 2025')),
    (11, 12, 'ONE MISSING MAGNET.', [X('ev-motor', 700, 800, 0, car=True, s=1.0, label='ONE CAR'), X('magnet', 1400, 780, 'missing magnet', dotted=True, q=True, qAt=0.6, label='MISSING')], dict(mood='danger')),
    (13, 14, 'WASHINGTON VS BEIJING.', [STOCK('capitol', 'US CAPITOL', 'WASHINGTON', 440, 600, 'Washington', r=-2, s=1.5), X('separation-plant', 960, 800, 'processing', n=3, s=0.8, split=False), STOCK('beijing', 'SKYLINE', 'BEIJING', 1480, 600, 'Beijing', r=2, s=1.5), TAG('PROCESSING', 960, 330, 'processing')], dict(source='Photos: Pixabay (Pixabay Content License), graded black and white')),
    (15, 16, 'THE QUESTION.', [FLAG('US', 'AMERICA', 480, 600, 'America', s=0.8), X('container-ship', 1260, 780, 'supplier', boxes=10, s=0.9, label='THE SUPPLIER IT STILL NEEDS'), BIG('?', 960, 420, 'question', 220)], dict(mood='danger')),
    # ---------------- 01 THE METAL
    (17, 19, 'INSIDE A MOTOR.', [X('ev-motor', 900, 800, 'electric motor', s=1.4), TAG('COPPER COILS', 1500, 360, 'copper'), X('magnet', 1560, 780, 'magnet spins', s=0.5), BT('A MAGNET SPINS', 420, 360, 'magnet spins')], {}),
    (20, 22, 'ELECTRICITY IN. MOVEMENT OUT.', [X('ev-motor', 960, 800, 'Electricity', s=1.3), ARROW(360, 560, 680, 560, 'Electricity'), TAG('ELECTRICITY', 480, 420, 'Electricity'), TAG('MOVEMENT', 1480, 420, 'Movement'), STAMP('SIMPLE', 1480, 640, 'Simple', 70)], {}),
    (23, 24, 'THE STRONGEST MOTORS.', [X('ev-motor', 580, 800, 'motors', s=1.0), X('magnet', 1360, 780, 'Rare earth magnets', s=1.1, label='RARE EARTH MAGNETS'), TAG('HARD TO REPLACE', 1360, 330, 'replace')], {}),
    (25, 26, 'SEVENTEEN ELEMENTS.', [X('oxide-jars', 960, 790, 'elements', jars=['La', 'Ce', 'Pr', 'Nd', 'Sm', 'Gd', 'Dy', 'Tb'], stepS=0.15, s=1.1, label='THE RARE-EARTH FAMILY'), TAG('17 ELEMENTS', 960, 330, 'seventeen'), BT('NOT ACTUALLY RARE', 1500, 440, 'despite')], {}),
    (27, 28, 'THE REAL PROBLEM.', [TAG('FINDING THEM', 520, 380, 'finding'), STAMP('EASY', 520, 600, 'finding', 80), X('separation-plant', 1240, 800, 'separating', n=4, label='SEPARATING: HARD')], {}),
    (29, 31, 'NEODYMIUM + PRASEODYMIUM.', [X('magnet', 960, 790, 'Neodymium', chips=['Nd', 'Pr'], chipAt=[0.3, 1.0], s=1.3), TAG('POWERFUL PERMANENT MAGNETS', 960, 330, 'permanent')], {}),
    (32, 33, 'DYSPROSIUM.', [X('magnet', 600, 790, 'dysprosium', chips=['Dy'], chipAt=[0.4], hot=True, hotAt=3.0), X('oxide-jars', 1360, 790, 'small amounts', jars=['Dy'], s=1.1, label='A SMALL AMOUNT'), TAG('HIGHER TEMPERATURES', 1360, 330, 'temperatures')], {}),
    (34, 38, 'IT GETS HOT.', [X('ev-motor', 420, 800, 'electric motors', hot=True, s=0.75), X('fighter-jet', 1080, 620, 'Aircraft', s=0.8, label='AIRCRAFT'), TAG('INDUSTRIAL MACHINERY', 1520, 360, 'Industrial'), STAMP('NO FAILURE', 1520, 800, 'failure', 60)], {}),
    (39, 39, 'WHERE THEY GO.', [X('ev-motor', 380, 800, 'electric vehicles', car=True, s=0.6), X('wind-turbine', 960, 830, 'wind turbines', s=0.8, openAt=2.2), X('fighter-jet', 1520, 620, 'weapons', s=0.6)], dict(source='IEA, critical minerals outlook')),
    (40, 42, 'ONE THING.', [X('separation-plant', 1380, 800, 0, n=3, s=0.7, split=False, label='CHEMISTRY'), STAMP('NOT NEEDED', 1380, 420, 'chemistry', 60), BIG('1', 600, 620, 'one thing', 260)], {}),
    (43, 45, 'MINERALS. FACTORIES. MONEY.', [X('rare-earth-mine', 420, 800, 'minerals', s=0.7), X('car-factory', 1000, 800, 'factories', stopAt=-1, s=0.7), TAG('MONEY', 1560, 420, 'money'), BIG('$', 1560, 680, 'money', 200)], {}),
    (46, 48, 'NO MAGNETS, NO CONTROL.', [X('rare-earth-mine', 480, 800, 'minerals', s=0.7), ARROW(720, 640, 1080, 640, 'usable'), X('magnet', 1380, 780, 'usable magnets', dotted=True, label='USABLE MAGNETS?'), STAMP('NO CONTROL', 960, 420, 'control', 80)], dict(mood='danger')),
    # ---------------- 02 THE GRIP
    (49, 50, 'DECADES.', [FLAG('CN', 'CHINA', 560, 600, 0), CAL('YEARS', 30, 1320, 620, 'decades', sub='DECADES'), TAG('LEFT BEHIND BY OTHERS', 1320, 330, 'leave behind')], {}),
    (51, 54, 'MINE → SEPARATE → REFINE → MAGNET.', [X('rare-earth-mine', 300, 800, 'mining', s=0.55), X('separation-plant', 780, 800, 'chemical separation', n=3, s=0.55, split=False), X('oxide-jars', 1230, 800, 'separation', jars=['Nd', 'Dy'], s=0.6), TAG('REFINING', 1230, 380, 'refining'), X('magnet', 1660, 800, 'magnet manufacturing', s=0.55)], {}),
    (55, 57, 'MINING GIVES ORE.', [STOCK('mine', 'OPEN-PIT MINE · STOCK PHOTO', 'MINING', 500, 560, 'Mining', r=-2, s=1.5), X('rare-earth-mine', 1000, 820, 'ore', mode='rock', s=0.9, label='ORE: ALL MIXED'), X('oxide-jars', 1560, 790, 'different elements', jars=['La', 'Nd', 'Dy', 'Ce'], s=0.7), TAG('A MIXTURE', 1560, 380, 'mixture')], dict(source='Mine photo: Pixabay (illustrative, not a specific site)')),
    (58, 60, 'SEPARATION IS HARD.', [X('separation-plant', 960, 800, 'Separating', n=6, s=1.1, counter='ROUND AFTER ROUND', splitAt=4.0), TAG('SIMILAR CHEMISTRY', 960, 330, 'similar')], {}),
    (61, 63, 'EXPENSIVE. DIFFICULT. SLOW.', [STAMP('EXPENSIVE', 520, 520, 'expensive', 70), STAMP('DIFFICULT', 960, 660, 'difficult', 70), CAL('YEARS', 10, 1420, 620, 'time', sub='EXPERTISE')], {}),
    (64, 64, '≈60% MINED. ≈90% PROCESSED.', [VS([60, 90], ['≈60%', '≈90%'], ['MINING', 'PROCESSING & REFINING'], 'ninety'), BT('IEA ASSESSMENTS', 960, 300, 'international'), X('separation-plant', 1700, 420, 'refining', n=2, s=0.4, split=False)], dict(mood='facts', source='International Energy Agency (2024 data, via S&P Global)')),
    (65, 67, 'THE STAGE THAT MATTERS.', [X('rare-earth-mine', 420, 800, 'dig up', s=0.7, tag='DIG'), X('oxide-jars', 1120, 790, 'raw material', jars=['Nd', 'Pr', 'Dy'], s=0.9, label='THE STAGE CHINA CONTROLS'), FLAG('CN', 'CHINA', 1120, 330, 'controls', s=0.5)], {}),
    (68, 71, 'MOUNTAIN PASS.', [X('rare-earth-mine', 960, 800, 'Mountain Pass', label='MOUNTAIN PASS', s=1.3), FLAG('US', 'CALIFORNIA', 1560, 400, 'California', s=0.5), BT('MINING FOR YEARS', 420, 360, 'years')], dict(source='MP Materials 10-Q filings (SEC)')),
    (72, 72, 'THE MISSING MIDDLE.', [X('rare-earth-mine', 420, 800, 'mine', s=0.6), X('separation-plant', 960, 800, 'processing', n=3, s=0.6, split=False, label='PROCESSING?'), X('magnet', 1500, 790, 'magnet-making', dotted=True, label='MAGNETS?')], {}),
    (73, 74, 'LYNAS.', [X('separation-plant', 760, 800, 'Lynas', n=3, label='LYNAS · MALAYSIA'), FLAG('AU', 'AUSTRALIA', 1440, 520, 'Australia-based', s=0.6), FLAG('MY', 'MALAYSIA', 1440, 780, 'Malaysia', s=0.6), X('oxide-jars', 760, 400, 'separated', jars=['Nd', 'Pr'], s=0.5)], dict(source='Lynas Rare Earths; Mining Technology')),
    (75, 77, 'ALTERNATIVES TAKE TIME.', [X('rare-earth-mine', 420, 800, 'new mine', s=0.7), X('magnet', 960, 790, 'magnet factory', n=3, label='MAGNET FACTORY'), X('separation-plant', 1500, 800, 'processing plant', n=2, s=0.6, split=False), STAMP('TAKES TIME', 960, 360, 'time', 70)], {}),
    (78, 81, 'THE GRIP.', [X('rare-earth-mine', 420, 800, 'every mine', s=0.6), FLAG('CN', 'CHINA', 960, 600, 'essential', s=0.7), X('car-factory', 1500, 800, 'manufacturer', stopAt=-1, s=0.6, label='MANUFACTURER'), STAMP('THE GRIP', 960, 360, 'grip', 100)], dict(mood='danger')),
    (82, 83, 'APRIL 2025.', [RIB('APRIL 2025', 'April'), FLAG('CN', 'BEIJING', 700, 600, 'Beijing'), STAMP('DEMONSTRATED', 1320, 600, 'demonstrated', 70)], dict(mood='danger')),
    # ---------------- 03 THE LICENCE
    (84, 85, 'SEVEN ELEMENTS.', [X('licence-form', 520, 820, 'export controls', header='EXPORT LICENCE REQUIRED'), X('oxide-jars', 1300, 790, 'seven', jars=['Sm', 'Gd', 'Tb', 'Dy', 'Lu', 'Sc', 'Y'], stepS=0.12, s=0.9), RIB('APRIL 2025', 'April')], dict(source='CSIS; Bloomberg Law; AP (April 2025 controls)')),
    (86, 88, 'NOT A BAN. A LICENCE.', [STAMP('NOT A BAN', 520, 560, 'complete ban', 70), X('container-ship', 960, 780, 'shipment', boxes=6, s=0.7), X('licence-form', 1480, 820, 'approval', stamp='APPROVAL', stampAt=2.6, s=0.85)], {}),
    (89, 90, 'WAIT FOR PERMISSION.', [X('licence-form', 960, 820, 0, n=5, hover=True, stamp='WAITING'), X('magnet', 1580, 780, 'magnets', n=3, s=0.6), TAG('WAIT FOR PERMISSION', 960, 300, 'permission')], {}),
    (91, 92, 'NO PLAN B.', [X('container-ship', 700, 780, 'supplier', boxes=4, ghost=True, s=0.9, label='ANOTHER SUPPLIER?'), STAMP('LIMITED', 1400, 560, 'limited', 90)], {}),
    (93, 96, 'THE POWER OF PAPERWORK.', [X('car-factory', 420, 800, 'factory', stopAt=-1, s=0.6), X('container-ship', 960, 780, 'supply route', boxes=6, s=0.6), X('licence-form', 1500, 820, 'paperwork', hover=True, stamp='', s=0.85), TAG('CONTROL THE PAPERWORK', 1500, 330, 'paperwork')], dict(mood='danger')),
    (97, 99, 'OCTOBER 2025.', [CAL('OCT', 9, 500, 620, 0, s=1.2, sub='2025'), X('licence-form', 1100, 820, 'export restrictions', header='NEW RULES', s=0.85), X('car-factory', 1600, 800, 'manufactured', stopAt=-1, s=0.55, label='MADE OVERSEAS')], dict(mood='danger', source='Jones Day; Mayer Brown (Oct 9, 2025 rules)')),
    (100, 102, 'ESCALATION.', [FLAG('US', 'WASHINGTON', 520, 600, 'Washington', s=0.8), FLAG('CN', '', 1400, 600, 'confrontation', s=0.8), STAMP('ESCALATED', 960, 600, 'escalated', 80)], dict(mood='danger', source='Widely reported (Oct 10-15, 2025)')),
    (103, 105, 'SOUTH KOREA.', [TRUMP(560, 600, 'Trump', r=-3, s=1.15), XI(1360, 600, 'Xi', r=3, s=1.15), RIB('BUSAN · OCT 30, 2025', 'South Korea'), STAMP('SUSPENDED', 960, 820, 'suspended', 70)], dict(source=f'White House fact sheet; Al Jazeera, Oct 30, 2025 · {CR_TX}')),
    (106, 107, 'THE APRIL RULES STAYED.', [X('licence-form', 600, 820, 'export control', header='OCT 2025 RULES', band='SUSPENDED', bandAt=0.4, s=0.9), X('licence-form', 1320, 820, 'April', header='APRIL 2025 · 7 ELEMENTS', stamp='STILL ON', stampAt=1.0, s=0.9)], dict(mood='danger', source='Bloomberg Law; Oregon Group')),
    (108, 110, 'JANUARY 10, 2027.', [CAL('JAN', 10, 700, 620, 'January', s=1.4, sub='2027'), X('licence-form', 1380, 820, 'export controls', band='SUSPENDED', bandAt=1.0, s=0.85)], dict(source='MOFCOM/GAC, Nov 9, 2026 (via S&P Global, Benchmark)')),
    (111, 114, 'EXTEND OR RETURN?', [CAL('JAN', 10, 480, 620, 0, s=1.0), CARD('A', 'EXTEND AGAIN', 1080, 560, 'extends', s=0.8), CARD('B', 'MEASURES RETURN', 1540, 560, 'return', s=0.8), X('car-factory', 1300, 880, 'manufacturers', stopAt=-1, s=0.45)], {}),
    # ---------------- 04 THE TARGETS
    (115, 117, 'EQUAL FOR ALL?', [FLAG('CN', 'CHINA', 420, 560, 'China', s=0.7), X('container-ship', 1000, 800, 'exports', boxes=9, s=0.8), STOCK('ship', 'CONTAINER SHIP · STOCK PHOTO', 'EXPORTS', 1560, 560, 'exports', r=2, s=1.3), BIG('?', 960, 400, 'equally', 200)], dict(source='Ship photo: Pixabay (illustrative)')),
    (118, 119, 'JAPAN.', [STOCK('tokyo', 'TOKYO · SKYLINE', 'JAPAN', 560, 590, 0, r=-2, s=1.6), FLAG('JP', 'JAPAN', 1000, 640, 0, s=0.7), X('magnet', 1520, 780, 'rare earths', label='ACCESS = POLITICS')], dict(source='Tokyo photo: Pixabay (Pixabay Content License)')),
    (120, 120, 'BACK IN 2010.', [X('container-ship', 760, 780, 'shipments', boxes=8, to=2, shrinkAt=3.0, label='HELD UP · 2010'), FLAG('JP', 'TOKYO', 1460, 520, 'Tokyo', s=0.6), HEDGE('reportedly')], dict(source='CSIS; Kitco (2010 islands dispute)')),
    (121, 124, 'JAPAN’S LESSON.', [FLAG('JP', 'JAPAN', 480, 600, 0, s=0.8), TAG('NATIONAL SECURITY', 480, 330, 'security'), ARROW(700, 620, 1000, 620, 'invested'), X('separation-plant', 1320, 800, 'Lynas', n=3, label='LYNAS')], dict(source='Lynas; JOGMEC (2011 investment)')),
    (125, 127, 'THE PRESSURE RETURNED.', [X('licence-form', 600, 820, 'export controls', stamp='UNCERTAIN', stampAt=3.0, s=0.9), X('car-factory', 1360, 800, 'manufacturers', stopAt=2.4, s=0.8, label='JAPANESE MANUFACTURERS'), RIB('2025 · 2026', '2025')], dict(source='Al Jazeera; Caixin (Jan 2026 dual-use ban); TrendForce')),
    (128, 130, 'WHO GETS IT?', [X('oxide-jars', 600, 790, 'material', jars=['Dy', 'Tb', 'Nd'], s=0.9), TAG('HOW MUCH?', 600, 330, 'how much'), TAG('WHO GETS IT?', 1360, 420, 'who could'), STAMP('CONDITIONS', 1360, 640, 'conditions', 70)], {}),
    (131, 136, 'NO FULL STOP NEEDED.', [X('container-ship', 480, 780, 'shipment', boxes=8, s=0.7), STAMP('UNCERTAINTY', 1120, 420, 'uncertainty', 55), X('car-factory', 1120, 820, 'production', stopAt=1.5, s=0.7), TAG('COSTS ↑', 1620, 420, 'costs')], {}),
    (137, 139, 'TWO VIEWS.', [FLAG('CN', 'BEIJING', 520, 600, 'Beijing', role='NATIONAL SECURITY'), FLAG('EU', 'OTHER GOVERNMENTS', 1400, 600, 'Other governments', role='ECONOMIC PRESSURE'), X('licence-form', 960, 840, 'export controls', s=0.55), TAG('BOTH MATTER', 960, 330, 'Both')], dict(source='MOFCOM statements; Japanese and US officials')),
    (140, 142, 'STOP, OR ALLOW.', [CARD('INPUT', 'A CRITICAL INPUT', 960, 600, 0), STAMP('STOP', 520, 620, 'stop', 100), STAMP('ALLOW', 1400, 620, 'allow', 100)], dict(mood='danger')),
    # ---------------- 05 AMERICA'S DEADLINE
    (143, 144, 'BACK TO WASHINGTON.', [STOCK('capitol', 'US CAPITOL', 'WASHINGTON', 440, 580, 'Washington', r=-2, s=1.4), X('pentagon', 1000, 820, 'Pentagon', s=0.9), STOCK('pentagon', 'AERIAL', 'PENTAGON', 1560, 580, 'Pentagon', r=2, s=1.5), TAG('A PROBLEM', 1000, 400, 'problem')], dict(source='Photos: Pixabay (Pixabay Content License)')),
    (145, 146, 'AWAY FROM CHINA.', [X('pentagon', 520, 800, 'defense contractors', s=0.8), X('oxide-jars', 1240, 790, 'covered materials', jars=['Nd', 'Dy', 'Tb'], label='FROM CHINA?'), CAL('JAN', 1, 1640, 470, 'January', s=0.7, sub='MILESTONE')], dict(source='DFARS 252.225-7052')),
    (147, 148, 'DFARS.', [X('pentagon', 960, 800, 'Defense', page='DFARS', pageAt=1.6, s=1.1), TAG('DEFENSE ACQUISITION RULES', 960, 330, 'Defense')], dict(source='acquisition.gov, DFARS 252.225-7052')),
    (149, 150, 'MINE TO MAGNET.', [X('rare-earth-mine', 420, 800, 'mining', s=0.6), ARROW(660, 640, 1080, 640, 'through'), X('magnet', 1400, 790, 'magnets', label='NdFeB MAGNET'), TAG('THE WHOLE SUPPLY CHAIN', 960, 330, 'further back')], dict(source='Federal Register 2024-11513 (May 30, 2024 final rule)')),
    (151, 153, 'THE DIRECTION IS CLEAR.', [STAMP('EXCEPTIONS', 520, 560, 'exceptions', 60), ARROW(760, 600, 1160, 600, 'direction'), X('fighter-jet', 1420, 620, 'military', s=0.8)], dict(source='DFARS 252.225-7052 (exceptions); Pillsbury')),
    (154, 155, 'THE PROBLEM?', [BIG('?', 700, 620, 'problem', 240), CARD('§', 'ONE SENTENCE IN A REGULATION', 1320, 600, 'sentence')], dict(mood='danger')),
    (156, 160, 'WHAT IT TAKES.', [X('rare-earth-mine', 300, 800, 'mines', s=0.5), X('separation-plant', 760, 800, 'Processing', n=2, s=0.5, split=False), TAG('EQUIPMENT', 1160, 380, 'equipment'), TAG('WORKERS', 1160, 460, 'workers'), X('magnet', 1560, 790, 'magnets at scale', n=4, s=0.6)], {}),
    (161, 164, 'MP MATERIALS.', [X('rare-earth-mine', 700, 800, 'Mountain Pass', label='MOUNTAIN PASS', s=1.0), CARD('MP', 'MP MATERIALS', 1400, 560, 'MP Materials'), X('magnet', 1400, 820, 'magnet manufacturing', n=3, s=0.55)], dict(source='MP Materials 10-Q (SEC); DoD agreement, July 2025')),
    (165, 167, 'AN AFTERNOON VS YEARS.', [CAL('YEARS', 5, 520, 620, 'years', sub='TO BUILD'), TAG('ANNOUNCED IN AN AFTERNOON', 1100, 360, 'announce'), X('car-factory', 1460, 800, 'factory', stopAt=-1, s=0.7, label='NOT IN AN AFTERNOON')], {}),
    (168, 170, 'UNCOMFORTABLE TIMING.', [CAL('JAN', 1, 520, 620, 'January', s=1.2), ARROW(760, 620, 1100, 620, 'expanding'), X('pentagon', 1400, 800, 'Pentagon', s=0.75), TAG('STILL DEVELOPING', 1400, 330, 'developing')], dict(mood='danger')),
    (171, 173, 'INDEPENDENCE?', [FLAG('US', 'AMERICA', 600, 600, 0), STAMP('IT DOES', 600, 830, 'It does', 50), CAL('JAN', 1, 1360, 620, 'deadline', sub='DEADLINE'), TAG('HOW MUCH?', 1360, 330, 'how much')], {}),
    (174, 175, 'WANTING VS PRODUCING.', [CARD('WANT', 'WANTING IT', 600, 600, 'Wanting'), CARD('MAKE', 'PRODUCING IT', 1320, 600, 'produce'), STAMP('≠', 960, 600, 'different', 140)], {}),
    # ---------------- 06 THREE ENDINGS
    (176, 179, 'TWO DATES.', [CAL('JAN', 1, 520, 620, 'January first', s=1.2, sub='PENTAGON'), CAL('JAN', 10, 1400, 620, 'January tenth', s=1.2, sub='CHINA'), TAG('9 DAYS', 960, 380, 'Nine days')], dict(mood='danger')),
    (180, 181, 'THREE POSSIBILITIES.', [CARD('1', 'EXTEND', 520, 600, 'three', s=0.9), CARD('2', 'EXPIRE', 960, 600, 'three', s=0.9), CARD('3', 'QUIET', 1400, 600, 'three', s=0.9)], {}),
    (182, 186, 'ONE: EXTEND.', [CARD('1', 'EXTENSION', 480, 600, 0), X('licence-form', 1140, 820, 'export restrictions', band='ON HOLD', bandAt=2.0, s=0.8), X('car-factory', 1620, 800, 'Manufacturers', stopAt=-1, s=0.55), TAG('MORE TIME', 1140, 330, 'more time')], {}),
    (187, 189, 'THE DEEPER PROBLEM.', [X('separation-plant', 760, 800, 'processing', n=4, s=0.9, label='STILL CHINA'), FLAG('CN', 'CHINA', 760, 330, 'China would', s=0.5), TAG('STILL NEEDS ALTERNATIVES', 1450, 420, 'alternatives')], {}),
    (190, 192, 'TWO: EXPIRE.', [CARD('2', 'EXPIRY', 480, 600, 0), CAL('JAN', 10, 1000, 620, 'expire', s=0.9), X('licence-form', 1520, 820, 'export controls', stamp='BACK', stampAt=3.0, s=0.8)], dict(mood='danger')),
    (193, 196, 'MORE UNCERTAINTY.', [X('car-factory', 520, 800, 'Manufacturers', stopAt=2.0, s=0.8), X('licence-form', 1150, 820, 'licensing', n=4, s=0.75), TAG('COSTS ↑', 1560, 420, 'expensive')], {}),
    (197, 200, 'THREE: THE QUIET ONE.', [CARD('3', 'QUIET', 520, 600, 0), STAMP('NO ANNOUNCEMENT', 1300, 520, 'announcement', 55), STAMP('NO BAN', 1300, 720, 'ban', 70)], {}),
    (201, 204, 'THE LICENCES CONTINUE.', [X('licence-form', 600, 820, 'licences', n=4, stamp='APPROVED', stampAt=1.0, s=0.85), X('container-ship', 1360, 780, 'shipments', boxes=10, dx=200, travel=3, s=0.8), TAG('FAST', 1200, 330, 'quickly'), TAG('SLOW', 1560, 330, 'longer')], {}),
    (205, 206, 'ONE APPROVAL AT A TIME.', [X('licence-form', 960, 820, 'approval', n=6, stamp='APPROVED', stampAt=0.8, s=1.1), TAG('NO SHUTDOWN NEEDED', 960, 300, 'shutting')], dict(mood='danger')),
    (207, 207, 'BACK TO AMERICA.', [FLAG('US', 'AMERICA', 760, 560, 'America', s=1.1), TAG('ITS OWN SUPPLY CHAIN', 760, 300, 'America'), CAL('JAN', 10, 1500, 620, 0, s=1.0, sub='NEXT: THE TENTH'), TAG('THE CRIMSON FORECAST', 1500, 330, 0)], {}),
]
# graded Pixabay loops behind key scenes (tools/pixabay_backdrops.py); every other scene gets the plain dossier backdrop.
FOOT = {0: 'globe-asia', 1: 'globe-asia', 2: 'globe-asia', 3: 'globe-asia', 5: 'globe-asia',
        55: 'mine-truck', 68: 'mine-truck', 161: 'mine-truck',
        82: 'embers', 190: 'embers', 97: 'embers',
        86: 'port-night', 93: 'port-night', 201: 'port-night',
        115: 'world-grid', 118: 'world-grid', 120: 'world-grid', 176: 'world-grid'}
CHAPTERS = [(0, '00 / THE SWITCH'), (17, '01 / THE METAL'), (49, '02 / THE GRIP'), (84, '03 / THE LICENCE'), (115, '04 / THE TARGETS'), (143, "05 / AMERICA'S DEADLINE"), (176, '06 / THREE ENDINGS')]


def ev_ok(item, text):
    p = item['p']
    if p.startswith('ep004.'): return D.ev_match(CUSTOM[p[6:]][0], text)
    R = RULES['compose'].get(p)
    if R and R.get('role') == 'generic' and R.get('evidence'): return D.ev_match(R['evidence'], text)
    return True


def token(item):
    p = item['p']
    if p.startswith('ep004.'): return f"{p[6:]} [CUSTOM {p}]"
    if p == 'card': return {'photo': 'card:photo [built]', 'text': 'card [built]'}.get(item.get('kind'), 'card [built]')
    return f"{p} [built]"


def main():
    # coverage + order
    covered = [i for a, b, *_ in G for i in range(a, b + 1)]
    if covered != list(range(len(LINES))): sys.exit(f'groups do not cover lines 0..{len(LINES) - 1} exactly once (got {len(covered)})')
    errs, shot = [], {}
    for a, b, title, items, extra in G:
        lines = LINES[a:b + 1]; joined = ' '.join(lines)
        per = {i: [] for i in range(a, b + 1)}
        for it in items:
            at = it.get('at', 0)
            home = a
            if isinstance(at, str):
                if at.lower() not in joined.lower(): errs.append(f'L{a}-{b} {title}: at word {at!r} not in the caption')
                home = next((i for i in range(a, b + 1) if at.lower() in LINES[i].lower()), a)
            if not ev_ok(it, LINES[home]):
                alt = next((i for i in range(a, b + 1) if ev_ok(it, LINES[i])), None)
                if alt is None: errs.append(f'L{a}-{b} {title}: {it["p"]} has no evidence word in any of its lines'); continue
                home = alt
            per[home].append(it)
        for i in range(a, b + 1):
            # custom-demand words in this line: add a scene custom prop that draws them
            for h in D.find_hits(LINES[i], LEX):
                if not h.get('custom'): continue
                if any(x['p'].startswith('ep004.') and D.ev_match(CUSTOM[x['p'][6:]][0], h['word']) for x in per[i]): continue
                c = next((x for x in items if x['p'].startswith('ep004.') and D.ev_match(CUSTOM[x['p'][6:]][0], h['word'])), None)
                if c is None: errs.append(f'L{i}: names {h["word"]!r} ({h["custom"]}) but scene "{title}" has no custom prop for it'); continue
                per[i].append(c)
            shot[i] = (title, per[i], a, b, extra)
    if errs: print('\n'.join(errs)); sys.exit(1)

    # ---- src/data/ep004.ts
    specs = []
    for a, b, title, items, extra in G:
        specs.append({'a': a, 'b': b, 'title': title, 'items': items, **extra, **({'footage': FOOT[a]} if a in FOOT else {})})
    ts = f"""import type {{Scene}} from '../types';
import type {{Mood}} from '../theme';
import TIMING from './ep004-timing.json';

// GENERATED by tools/gen_ep004.py from its scene list (edit there, then re-run). EP 004 rebuild, owner-edited narration.
// One compose scene spans lines a..b (the owner's script has many 1-2 s lines); items land on their narrated word `at`.
// No burnt-in captions on long-form (DIRECTOR-NOTES 48): captions: false, YouTube gets the SRT.
type Spec = {{a: number; b: number; title: string; items: any[]; mood?: Mood; source?: string; sub?: string; footage?: string}};
const SPECS: Spec[] = {json.dumps(specs, ensure_ascii=False, indent=0)};
const CHAPTERS: [number, string][] = {json.dumps(CHAPTERS, ensure_ascii=False)};
type Line = {{text: string; start: number; speechEnd: number; next: number}};

export const build = (): Scene[] => {{
  const t = TIMING as Line[];
  if (t.length !== {len(LINES)}) throw new Error(`ep004: timing has ${{t.length}} lines, expected {len(LINES)}`);
  return SPECS.map((sp, k) => {{
    const ch = [...CHAPTERS].reverse().find(([s]) => sp.a >= s)!;
    const start = k === 0 ? 0 : t[sp.a].start;
    const end = sp.b + 1 < t.length ? t[sp.b + 1].start : t[sp.b].next;
    const caption = t.slice(sp.a, sp.b + 1).map((l) => l.text).join(' ');
    return {{
      template: 'recipe', recipe: 'compose', items: sp.items, title: sp.title, sub: sp.sub, source: sp.source,
      mood: sp.mood ?? 'context', chapter: ch[1], caption, captions: false,
      seconds: end - start, speak: t[sp.b].speechEnd - start, line: sp.a, part: 0,
      backdrop: 'dossier', footage: sp.footage, ep: '004',
    }} as Scene;
  }});
}};
"""
    (STUDIO / 'src/data/ep004.ts').write_text(ts, encoding='utf-8')

    # ---- shot-list.md (1:1 with the narration lines)
    T = json.load(open(STUDIO / 'src/data/ep004-timing.json', encoding='utf-8'))
    out = ['# EP 004: Shot list (rebuild, owner-edited narration; generated by `studio/tools/gen_ep004.py`)', '',
           'Line N = `### L<N>` (0-based, 1:1 with `narration-tts.txt`). Times are the REAL ones from `src/data/ep004-timing.json`.',
           'One picture (scene) can span several short lines; SEE names the scene, PROP names what lands on that line (plus the scene prop its words need).',
           'Look: the 2D dossier on the dark grid only (rule 49); no burnt-in captions (rule 48); never static over 5 s; SFX under the voice, no risers.', '']
    chap = dict(CHAPTERS)
    for i, text in enumerate(LINES):
        if i in chap: out += [f'## Chapter: {chap[i]}', '']
        title, items, a, b, extra = shot[i]
        props = ', '.join(dict.fromkeys(token(x) for x in items)) or 'text [built]'
        timing = ' '.join(f"{x['at'].lower().replace(' ', '-')}@{T[i]['start']:.1f}" for x in items if isinstance(x.get('at'), str))
        see = f'Scene "{title}" (lines {a}-{b})' + ('' if i != a else ': ' + ', '.join(dict.fromkeys(x.get('label') or x.get('text') or x.get('name') or x['p'] for x in shot[i][1] or [{'p': 'scene opens'}])))
        out += [f'### L{i} · {T[i]["start"]:.1f} s', f'> {text}', f'SEE: {see}', f'PROP: {props}']
        if timing: out.append(f'TIMING: {timing}')
        if extra.get('source') and i == a: out.append(f"SRC: {extra['source']}")
        if any(x.get('text') == 'ACCORDING TO REPORTS' for x in items): out.append('HEDGE: ACCORDING TO REPORTS')
        out.append('')
    (EP / 'shot-list.md').write_text('\n'.join(out), encoding='utf-8')

    # ---- custom-props.md
    cp = ['# EP 004 custom props (coded in `studio/src/props/custom/ep004/`; evidence = the regex in `index.ts`)', '',
          '| id | evidence (regex of narration words) | what it draws |', '|---|---|---|']
    cp += [f"| `ep004.{k}` | `{v[0].replace('|', chr(92) + '|')}` | {v[1]} |" for k, v in CUSTOM.items()]
    (EP / 'custom-props.md').write_text('\n'.join(cp) + '\n', encoding='utf-8')
    print(f'{len(G)} scenes for {len(LINES)} lines -> src/data/ep004.ts, {EP.name}/shot-list.md, custom-props.md')


if __name__ == '__main__':
    main()
