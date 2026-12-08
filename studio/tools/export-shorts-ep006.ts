// EP 006 Shorts: dump each Short's voice file and sound events for tools/mix_short.py.
//   npx tsx tools/export-shorts-ep006.ts out/ep006/shorts-mix.json
// Same event rules as tools/export-shorts.ts (kept separate so the EP 003 Shorts stay untouched): scene events from Compose,
// a soft whoosh on every cut, one gentle hit on the hook. No risers (DIRECTOR-NOTES 15/25), no chapter sound (57).
import {writeFileSync} from 'node:fs';
import {SHORTS_EP006} from '../src/data/shorts-ep006';
import {COMPOSE} from '../src/props/Compose';

const out = SHORTS_EP006.map((s: any) => {
  let t = 0; const events: any[] = []; const scenes: any[] = [];
  s.scenes.forEach((sc: any, i: number) => {
    scenes.push({start: +t.toFixed(3), seconds: +sc.seconds.toFixed(3), title: sc.title});
    for (const e of COMPOSE.events(sc)) events.push({...e, t: +(t + e.t).toFixed(3)});
    if (i > 0) events.push({t: +(t + 0.02).toFixed(3), kind: 'whoosh', db: -26, v: i});
    t += sc.seconds;
  });
  events.push({t: 0.12, kind: 'impact', db: -12, v: 1});
  return {id: s.id, total: +t.toFixed(3), voiceFile: s.voiceFile, voiceOffset: s.voiceOffset, events, scenes,
    comp: `Short-EP006-${s.n}`, wav: `out/ep006/shorts/${s.id}.wav`, out: `out/ep006/shorts/${s.id}.mp4`};
});
writeFileSync(process.argv[2] ?? 'out/ep006/shorts-mix.json', JSON.stringify(out, null, 1));
console.log(out.map((o) => `${o.id}: ${o.total.toFixed(1)} s, ${o.events.length} events`).join('\n'));
