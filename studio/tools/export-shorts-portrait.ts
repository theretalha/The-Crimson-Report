// EP 004 / EP 005 Shorts (portrait technique scenes): dump each Short's voice file and sound events for tools/mix_short.py, plus scene frames for stills.
//   npx tsx tools/export-shorts-portrait.ts out/shorts-portrait-mix.json
// A soft whoosh on every cut, a faint tick on every spoken beat inside a scene, one gentle hit on the hook. No risers, no chapter sound (notes 15, 25, 57).
import {writeFileSync} from 'node:fs';
import {SHORTS_EP004, SHORTS_EP005} from '../src/data/shorts-portrait';

const out = [...SHORTS_EP004, ...SHORTS_EP005].map((s: any) => {
  let t = 0; const events: any[] = []; const scenes: any[] = [];
  s.scenes.forEach((sc: any, i: number) => {
    scenes.push({start: +t.toFixed(3), seconds: +sc.seconds.toFixed(3), title: sc.title, frame: Math.round((t + sc.seconds * 0.6) * 30)});
    if (i > 0) events.push({t: +(t + 0.02).toFixed(3), kind: 'whoosh', db: -24, v: i});
    (sc.beats ?? []).forEach((b: number, q: number) => { if (q > 0) events.push({t: +(t + b).toFixed(3), kind: 'tick', db: -22, f: 1175 + 130 * (q % 3)}); });
    t += sc.seconds;
  });
  events.push({t: 0.12, kind: 'impact', db: -12, v: 1});
  const e = s.ep;
  return {id: s.id, ep: e, total: +t.toFixed(3), voiceFile: s.voiceFile, voiceOffset: s.voiceOffset, events, scenes,
    comp: `Short-EP${e.padStart(3, '0')}-${s.n}`, wav: `out/ep${e}/shorts/${s.id}.wav`, out: `out/ep${e}/shorts/${s.id}.mp4`};
});
writeFileSync(process.argv[2] ?? 'out/shorts-portrait-mix.json', JSON.stringify(out, null, 1));
console.log(out.map((o) => `${o.comp} ${o.id}: ${o.total.toFixed(1)} s, ${o.events.length} events, ${o.scenes.length} scenes`).join('\n'));
