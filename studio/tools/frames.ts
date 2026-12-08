// Dev helper: render stills at given episode times (seconds) from an existing bundle, e.g. to judge a motion sequence.
//   npx remotion bundle src/index.ts --out-dir=out/_bundle --log=error
//   npx tsx tools/frames.ts EP005 out/dev 71.5,74.5,77        (times in seconds)   or   --frames 2145,2235
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import {mkdirSync} from 'node:fs';
const [id, outDir, list, flag] = process.argv.slice(2);
if (!id || !outDir || !list) { console.error('usage: npx tsx tools/frames.ts <comp> <outDir> <t1,t2,...> [--frames]'); process.exit(2); }
mkdirSync(outDir, {recursive: true});
(async () => {
  const browser = await openBrowser('chrome', {browserExecutable: process.env.CRIMSON_BROWSER ?? null, chromiumOptions: {}});
  const composition = await selectComposition({serveUrl: 'out/_bundle', id, puppeteerInstance: browser});
  for (const v of list.split(',').map(Number)) {
    const frame = Math.min(composition.durationInFrames - 1, flag === '--frames' ? v : Math.round(v * 30));
    await renderStill({composition, serveUrl: 'out/_bundle', output: `${outDir}/f${String(frame).padStart(5, '0')}.png`, frame, puppeteerInstance: browser});
    console.log('frame', frame);
  }
  await browser.close({silent: true});
})();
