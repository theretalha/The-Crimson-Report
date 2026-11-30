import React from 'react';
import {Composition} from 'remotion';
import {Episode, totalFrames} from './Episode';
import {EP002_HOOK} from './data/ep002-hook';
import {SHORT_001} from './data/short-001-taiwan';
import {PREVIEW} from './data/preview';
import {buildEp003} from './data/ep003';
import {StyleTest} from './pro/StyleTest';
import {ProbeSelfTest} from './components/ProbeSelfTest';
import {ThumbA, ThumbB, ThumbB2, ThumbC} from './Thumbs';
import {RepackR1, RepackR2, RepackR3} from './ThumbsRepack';
import {CurioTest, CurioTest2} from './stickman/CurioTest';
import {CurioFilm} from './stickman/CurioFilm';
import {SHORTS_EP003} from './data/shorts-ep003';
import {SHORT_T1} from './data/short-t1';
import {EXAMPLE_CUSTOM} from './data/example-custom';
import {build as buildEp000} from './data/ep000';
import {build as buildEp004} from './data/ep004';
import {ShortStyleDemo, DEMO_FRAMES} from './demo/ShortStyleDemo';
import {SOUNDBITE_DEMO} from './demo/SoundbiteDemo';

const EP004 = buildEp004();

const EP003 = buildEp003();
import {FPS, H, W} from './theme';

export const Root: React.FC = () => (
  <>
    {/* Shorts: vertical 1080x1920 */}
    <Composition id="Short-001-Taiwan" component={Episode} durationInFrames={totalFrames(SHORT_001)}
      fps={FPS} width={H} height={W} defaultProps={{scenes: SHORT_001}} />
    {/* EP 003: full long video, synced to the TTS audio */}
    <Composition id="EP003-Nvidia" component={Episode} durationInFrames={totalFrames(EP003)}
      fps={FPS} width={W} height={H} defaultProps={{scenes: EP003, audio: 'audio/ep003-mix.wav', sfx: false}} />
    <Composition id="Thumb-A" component={ThumbA} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-B" component={ThumbB} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-B2" component={ThumbB2} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="CurioTest" component={CurioTest} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="CurioTest2" component={CurioTest2} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="CurioFilm" component={CurioFilm} durationInFrames={300} fps={FPS} width={W} height={H} />
    <Composition id="Short-EP003-0" component={Episode} durationInFrames={totalFrames(SHORTS_EP003[0].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP003[0].scenes, sfx: false}} />
    <Composition id="Short-EP003-1" component={Episode} durationInFrames={totalFrames(SHORTS_EP003[1].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP003[1].scenes, sfx: false}} />
    <Composition id="Short-EP003-2" component={Episode} durationInFrames={totalFrames(SHORTS_EP003[2].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP003[2].scenes, sfx: false}} />
    <Composition id="Short-EP003-3" component={Episode} durationInFrames={totalFrames(SHORTS_EP003[3].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP003[3].scenes, sfx: false}} />
    <Composition id="Short-EP003-4" component={Episode} durationInFrames={totalFrames(SHORTS_EP003[4].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP003[4].scenes, sfx: false}} />
    <Composition id="Short-T1" component={Episode} durationInFrames={totalFrames(SHORT_T1.scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORT_T1.scenes, sfx: false}} />
    {/* EP 004: China's rare earth clock */}
    <Composition id="EP004" component={Episode} durationInFrames={totalFrames(EP004)} fps={FPS} width={W} height={H} defaultProps={{scenes: EP004, audio: 'audio/ep004-mix.wav', sfx: false}} />
    <Composition id="EP000" component={Episode} durationInFrames={totalFrames(buildEp000())} fps={FPS} width={W} height={H} defaultProps={{scenes: buildEp000(), sfx: false}} />
    <Composition id="Example-CustomProp" component={Episode} durationInFrames={totalFrames(EXAMPLE_CUSTOM)} fps={FPS} width={W} height={H} defaultProps={{scenes: EXAMPLE_CUSTOM, sfx: false}} />
    <Composition id="Thumb-C" component={ThumbC} durationInFrames={1} fps={FPS} width={W} height={H} />
    {/* Nvidia video repackage (Nov 29, 2026 audit): new thumbnails for Test & compare */}
    <Composition id="Repack-R1" component={RepackR1} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Repack-R2" component={RepackR2} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Repack-R3" component={RepackR3} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="ProbeSelfTest" component={ProbeSelfTest} durationInFrames={10} fps={FPS} width={W} height={H} />
    <Composition id="StyleTest" component={StyleTest} durationInFrames={120} fps={FPS} width={W} height={H} />
    <Composition id="Demo-ShortStyle" component={ShortStyleDemo} durationInFrames={DEMO_FRAMES} fps={FPS} width={H} height={W} />
    <Composition id="Demo-Soundbite" component={Episode} durationInFrames={totalFrames(SOUNDBITE_DEMO)} fps={FPS} width={W} height={H} defaultProps={{scenes: SOUNDBITE_DEMO, sfx: false}} />
    {/* Long video: 1920x1080 */}
    <Composition id="EP002-Hook" component={Episode} durationInFrames={totalFrames(EP002_HOOK)}
      fps={FPS} width={W} height={H} defaultProps={{scenes: EP002_HOOK}} />
    <Composition id="Preview" component={Episode} durationInFrames={totalFrames(PREVIEW)}
      fps={FPS} width={H} height={W} defaultProps={{scenes: PREVIEW}} />
  </>
);
