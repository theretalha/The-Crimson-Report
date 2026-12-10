import React from 'react';
import {register} from '../registry';
import {CudaWall, cudaWallEvents, GpuCard, gpuCardEvents, AscendChip, ascendChipEvents, CodePort, codePortEvents, DevDesk, devDeskEvents, AiModel, aiModelEvents, TrainingRun, trainingRunEvents, Superpod, superpodEvents, LicenseTerms, licenseTermsEvents, ContestBoard, contestBoardEvents, Sheet, sheetEvents} from './Props';

// A prop drawn on a cream sheet gets ink colours instead of cream (item field `ink: true`).
const onInk = (C: any) => (p: any) => React.createElement(C, {...p, fg: p.it?.ink ? '#0A0A0A' : p.fg});

// EP 010 custom props. Evidence regexes match episodes/010-huawei-vs-cuda/custom-props.md.
register({id: 'ep010.cuda-wall', describes: 'Brick wall of green code lines built row by row with a 2006-2026 ruler; gate, outline, crack, shrink', evidence: 'cuda|software|code|tools?|librar(?:y|ies)|programs?|wall|download|cann|tilelang', hero: true, Comp: onInk(CudaWall), events: cudaWallEvents});
register({id: 'ep010.gpu-card', describes: 'Generic gaming graphics card with two fans and a gold edge connector; spin, bench, pair, board', evidence: 'graphics cards?|gaming cards?|cards?|gpus?|nvidia|chips?|hardware', hero: true, Comp: onInk(GpuCard), events: gpuCardEvents});
register({id: 'ep010.ascend-chip', describes: 'Flat 2D chip package (tone ascend crimson or nvidia slate-green); a pile whose chips pop in one by one with a pop sound, conveyor with buyer queue, slot (backup to default), grid', evidence: 'huawei|ascend|chips?', hero: true, Comp: onInk(AscendChip), events: ascendChipEvents});
register({id: 'ep010.code-port', describes: 'CUDA code block lifting off a laptop into a converter funnel with red errors; misfit, box, robot', evidence: 'rewrit\\w*|moving|move|switch\\w*|translat\\w*|language|toolkit|cann|code|tools?|software|package', hero: true, Comp: onInk(CodePort), events: codePortEvents});
register({id: 'ep010.dev-desk', describes: 'Faceless engineer at a laptop with code on screen; row, queue, class, agent', evidence: 'engineers?|developers?|researchers?|programmers?|chemist|physicist|team|labs?|desk', hero: true, Comp: onInk(DevDesk), events: devDeskEvents});
register({id: 'ep010.ai-model', describes: 'AI model as a block of stacked layers on a pedestal; sealed, glass, blueprint, polish', evidence: 'models?|alexnet|network|deepseek|kimi|r2|v5|ai|lab', hero: true, Comp: onInk(AiModel), events: aiModelEvents});
register({id: 'ep010.training-run', describes: 'Training-run monitor: progress bar and loss line crash red, RUNS: 0 counter; ok variant', evidence: 'training|runs?|crack|finish\\w*|successful|works', hero: true, Comp: onInk(TrainingRun), events: trainingRunEvents});
register({id: 'ep010.superpod', describes: 'Rows of cabinets filling with chips, cables drawing on, hall glows as one machine; demand gauge', evidence: 'superpods?|thousands?|machine|data cent(?:er|re)|order|hall|arriving|training', hero: true, Comp: onInk(Superpod), events: superpodEvents});
register({id: 'ep010.license-terms', describes: 'Licence page that scrolls with one clause highlighted crimson and a TRANSLATION LAYERS tag', evidence: 'licen[cs]e|terms|bars|translat\\w*', hero: true, Comp: onInk(LicenseTerms), events: licenseTermsEvents});
register({id: 'ep010.contest-board', describes: 'Image-contest scoreboard with the AlexNet row far ahead and a crimson margin bar', evidence: 'contest|won|win|margin', hero: true, Comp: onInk(ContestBoard), events: contestBoardEvents});
register({id: 'ep010.sheet', describes: 'Cream paper sheet pinned behind a scene (a framed card, not a full background)', evidence: '[a-z]', hero: false, Comp: Sheet, events: sheetEvents});
