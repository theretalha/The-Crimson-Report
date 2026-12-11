import React from 'react';
import {Composition} from 'remotion';
import {Episode, totalFrames} from './Episode';
import {ActedTest, ACTED_TEST_FRAMES} from './cast/test/ActedTest';
import {SetsShowcase, SETS_FRAMES, ActedDataDemo} from './cast/test/SetsShowcase';
import {EP002_HOOK} from './data/ep002-hook';
import {SHORT_001} from './data/short-001-taiwan';
import {PREVIEW} from './data/preview';
import {buildEp003} from './data/ep003';
import {StyleTest} from './pro/StyleTest';
import {ProbeSelfTest} from './components/ProbeSelfTest';
import {ThumbA, ThumbB, ThumbB2, ThumbC, ThumbD, ThumbD2} from './Thumbs';
import {RepackR1, RepackR2, RepackR3} from './ThumbsRepack';
import {ThumbE6A, ThumbE6B, ThumbE6C} from './ThumbsEp006';
import {THUMBS_SHORTS_EP006} from './ThumbsShortsEp006';
import {ThumbE8A, ThumbE8B, ThumbE8C, ThumbE8Aflow, ThumbE8Bflow, ThumbE8Cflow} from './ThumbsEp008';
import {FontSheet} from './ThumbFonts009';
import {ThumbE9A, ThumbE9B, ThumbE9C, ThumbE9D, ThumbE9E, ThumbE9F} from './ThumbsEp009';
import {ThumbE10A, ThumbE10B, ThumbE10C, ThumbE10D, ThumbE10E, ThumbE10F, ThumbE10H, ThumbE10I, ThumbE10J, ThumbE10K, ThumbE10L, ThumbE10M, ThumbE10N} from './ThumbsEp010';
import {CurioTest, CurioTest2} from './stickman/CurioTest';
import {CurioFilm} from './stickman/CurioFilm';
import {SHORTS_EP003} from './data/shorts-ep003';
import {SHORT_T1} from './data/short-t1';
import {SHORTS_EP006} from './data/shorts-ep006';
import {FONT_TEST, FinalN1, FinalN2, FinalN3} from './ThumbsEp004v7';
import {ThumbE4A, ThumbE4B, ThumbE4C, ThumbE4N1, ThumbE4N2, ThumbE4N3} from './ThumbsEp004';
import {SHORTS_EP004, SHORTS_EP005} from './data/shorts-portrait';
import {EXAMPLE_CUSTOM, EXAMPLE_MATCHCUT, EXAMPLE_MATCHCUT30, EXAMPLE_BACKDROPS, EXAMPLE_COLOURS, EXAMPLE_EXPLAINER30} from './data/example-custom';
import {ExplainerShowcase} from './demo/ExplainerShowcase';
import {build as buildEp000} from './data/ep000';
import {build as buildEp004} from './data/ep004';
import {build as buildEp005} from './data/ep005';
import {build as buildEp006} from './data/ep006';
import {build as buildEp008} from './data/ep008';
import {build as buildEp009} from './data/ep009';
import {build as buildEp010} from './data/ep010';
import {EP005_BOARD_FRAMES, Ep005Board} from './Ep005Board';
import {ShortStyleDemo, DEMO_FRAMES} from './demo/ShortStyleDemo';
import {SOUNDBITE_DEMO} from './demo/SoundbiteDemo';


const EP003 = buildEp003();
const EP004 = buildEp004();
const EP005 = buildEp005();
const EP006 = buildEp006();
const EP008 = buildEp008();
const EP009 = buildEp009();
const EP010 = buildEp010();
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
    <Composition id="Short-EP004-1" component={Episode} durationInFrames={totalFrames(SHORTS_EP004[0].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP004[0].scenes, sfx: false}} />
    <Composition id="Short-EP004-2" component={Episode} durationInFrames={totalFrames(SHORTS_EP004[1].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP004[1].scenes, sfx: false}} />
    <Composition id="Short-EP004-3" component={Episode} durationInFrames={totalFrames(SHORTS_EP004[2].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP004[2].scenes, sfx: false}} />
    <Composition id="Short-EP004-4" component={Episode} durationInFrames={totalFrames(SHORTS_EP004[3].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP004[3].scenes, sfx: false}} />
    <Composition id="Short-EP005-1" component={Episode} durationInFrames={totalFrames(SHORTS_EP005[0].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP005[0].scenes, sfx: false}} />
    <Composition id="Short-EP005-2" component={Episode} durationInFrames={totalFrames(SHORTS_EP005[1].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP005[1].scenes, sfx: false}} />
    <Composition id="Short-EP005-3" component={Episode} durationInFrames={totalFrames(SHORTS_EP005[2].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP005[2].scenes, sfx: false}} />
    <Composition id="Short-EP005-4" component={Episode} durationInFrames={totalFrames(SHORTS_EP005[3].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP005[3].scenes, sfx: false}} />
    <Composition id="Short-EP006-1" component={Episode} durationInFrames={totalFrames(SHORTS_EP006[0].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP006[0].scenes, sfx: false}} />
    <Composition id="Short-EP006-2" component={Episode} durationInFrames={totalFrames(SHORTS_EP006[1].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP006[1].scenes, sfx: false}} />
    <Composition id="Short-EP006-3" component={Episode} durationInFrames={totalFrames(SHORTS_EP006[2].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP006[2].scenes, sfx: false}} />
    <Composition id="Short-EP006-4" component={Episode} durationInFrames={totalFrames(SHORTS_EP006[3].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP006[3].scenes, sfx: false}} />
    <Composition id="Short-EP006-5" component={Episode} durationInFrames={totalFrames(SHORTS_EP006[4].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP006[4].scenes, sfx: false}} />
    <Composition id="Short-EP006-6" component={Episode} durationInFrames={totalFrames(SHORTS_EP006[5].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP006[5].scenes, sfx: false}} />
    <Composition id="Short-EP006-7" component={Episode} durationInFrames={totalFrames(SHORTS_EP006[6].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP006[6].scenes, sfx: false}} />
    <Composition id="Short-EP006-8" component={Episode} durationInFrames={totalFrames(SHORTS_EP006[7].scenes)} fps={FPS} width={H} height={W} defaultProps={{scenes: SHORTS_EP006[7].scenes, sfx: false}} />
    {/* EP 004 (rebuild): America's rare earth deadline */}
    <Composition id="EP004" component={Episode} durationInFrames={totalFrames(EP004)} fps={FPS} width={W} height={H} defaultProps={{scenes: EP004, audio: 'audio/ep004-mix.wav', sfx: false}} />
    {/* EP 005: ASML export controls & MATCH Act */}
    <Composition id="EP005" component={Episode} durationInFrames={totalFrames(EP005)} fps={FPS} width={W} height={H} defaultProps={{scenes: EP005, audio: 'audio/ep005-mix.wav', sfx: false}} />
    <Composition id="EP005-Board" component={Ep005Board} durationInFrames={EP005_BOARD_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="EP008" component={Episode} durationInFrames={totalFrames(EP008)} fps={FPS} width={W} height={H} defaultProps={{scenes: EP008, audio: 'audio/ep008-mix.wav', sfx: false}} />
    <Composition id="EP009" component={Episode} durationInFrames={totalFrames(EP009)} fps={FPS} width={W} height={H} defaultProps={{scenes: EP009, audio: 'audio/ep009-mix.wav', sfx: false}} />
    <Composition id="EP010" component={Episode} durationInFrames={totalFrames(EP010)} fps={FPS} width={W} height={H} defaultProps={{scenes: EP010, audio: 'audio/ep010-mix.wav', sfx: false}} />
    <Composition id="EP006" component={Episode} durationInFrames={totalFrames(EP006)} fps={FPS} width={W} height={H} defaultProps={{scenes: EP006, audio: 'audio/ep006-mix.wav', sfx: false}} />
    <Composition id="Thumb-D2" component={ThumbD2} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-D" component={ThumbD} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="EP000" component={Episode} durationInFrames={totalFrames(buildEp000())} fps={FPS} width={W} height={H} defaultProps={{scenes: buildEp000(), sfx: false}} />
    <Composition id="Example-CustomProp" component={Episode} durationInFrames={totalFrames(EXAMPLE_CUSTOM)} fps={FPS} width={W} height={H} defaultProps={{scenes: EXAMPLE_CUSTOM, sfx: false}} />
    <Composition id="Example-MatchCut" component={Episode} durationInFrames={totalFrames(EXAMPLE_MATCHCUT)} fps={FPS} width={W} height={H} defaultProps={{scenes: EXAMPLE_MATCHCUT, sfx: false}} />
    <Composition id="Example-MatchCut30" component={Episode} durationInFrames={totalFrames(EXAMPLE_MATCHCUT30)} fps={FPS} width={W} height={H} defaultProps={{scenes: EXAMPLE_MATCHCUT30, sfx: false}} />
    <Composition id="Example-Backdrops" component={Episode} durationInFrames={totalFrames(EXAMPLE_BACKDROPS)} fps={FPS} width={W} height={H} defaultProps={{scenes: EXAMPLE_BACKDROPS, sfx: false}} />
    <Composition id="Example-Colours" component={Episode} durationInFrames={totalFrames(EXAMPLE_COLOURS)} fps={FPS} width={W} height={H} defaultProps={{scenes: EXAMPLE_COLOURS, sfx: false}} />
    <Composition id="Example-Explainer30" component={Episode} durationInFrames={totalFrames(EXAMPLE_EXPLAINER30)} fps={FPS} width={W} height={H} defaultProps={{scenes: EXAMPLE_EXPLAINER30, sfx: false}} />
    <Composition id="Example-Showcase" component={ExplainerShowcase} durationInFrames={900} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-C" component={ThumbC} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E4N1" component={ThumbE4N1} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E4N2" component={ThumbE4N2} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E4N3" component={ThumbE4N3} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E4Final-N1" component={FinalN1} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E4Final-N2" component={FinalN2} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E4Final-N3" component={FinalN3} durationInFrames={1} fps={FPS} width={W} height={H} />
    {FONT_TEST.map((t) => <Composition key={t.id} id={t.id} component={t.C} durationInFrames={1} fps={FPS} width={W} height={H} />)}
    <Composition id="Thumb-E4A" component={ThumbE4A} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E4B" component={ThumbE4B} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E4C" component={ThumbE4C} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E6A" component={ThumbE6A} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E6B" component={ThumbE6B} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E6C" component={ThumbE6C} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E8A" component={ThumbE8A} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E8B" component={ThumbE8B} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E8C" component={ThumbE8C} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E8Aflow" component={ThumbE8Aflow} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E8Bflow" component={ThumbE8Bflow} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E8Cflow" component={ThumbE8Cflow} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E9A" component={ThumbE9A} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E9B" component={ThumbE9B} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E9C" component={ThumbE9C} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E9D" component={ThumbE9D} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E9E" component={ThumbE9E} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E9F" component={ThumbE9F} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10A" component={ThumbE10A} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10B" component={ThumbE10B} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10C" component={ThumbE10C} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10D" component={ThumbE10D} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10E" component={ThumbE10E} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10F" component={ThumbE10F} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10H" component={ThumbE10H} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10I" component={ThumbE10I} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10J" component={ThumbE10J} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10K" component={ThumbE10K} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10L" component={ThumbE10L} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10M" component={ThumbE10M} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Thumb-E10N" component={ThumbE10N} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Test-Acted" component={ActedTest} durationInFrames={ACTED_TEST_FRAMES} fps={FPS} width={W} height={H} defaultProps={{withAudio: true}} />
    <Composition id="Test-Sets" component={SetsShowcase} durationInFrames={SETS_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Test-ActedData" component={ActedDataDemo} durationInFrames={180} fps={FPS} width={W} height={H} />
    <Composition id="FontSheet009" component={FontSheet} durationInFrames={1} fps={FPS} width={W} height={H} />
    {THUMBS_SHORTS_EP006.map((t) => <Composition key={t.id} id={`Thumb-ShortE6-${t.id}`} component={t.C} durationInFrames={1} fps={FPS} width={H} height={W} />)}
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
