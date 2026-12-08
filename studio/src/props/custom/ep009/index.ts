import {register} from '../registry';
import {GpuBoard, gpuBoardEvents, AscendChip, ascendChipEvents, HbmStack, hbmStackEvents, Superpod, superpodEvents, CudaWall, cudaWallEvents} from './Chips';
import {BudgetLedger, budgetLedgerEvents, RemoteLink, remoteLinkEvents, LicenseForm, licenseFormEvents, Fab, fabEvents, DutchMachine, dutchMachineEvents} from './Plant';

// EP 009 custom props. Evidence regexes match episodes/009-huawei-vs-nvidia/custom-props.md.
register({id: 'ep009.budget-ledger', describes: 'Ledger page; a budget row writes on, tears in half, takes stamps', evidence: 'budgets?|yuan|spend\\w*|set aside|planned|plans?|purchase orders?|money|billions?|dollars|amounts?', hero: true, Comp: BudgetLedger, events: budgetLedgerEvents});
register({id: 'ep009.gpu-board', describes: 'Generic AI accelerator board: big die, memory blocks, gold edge connector', evidence: 'nvidia|gpus?|chips?|h200s?|servers?|hardware|chipmaker', hero: true, Comp: GpuBoard, events: gpuBoardEvents});
register({id: 'ep009.ascend-chip', describes: 'Square chip package tagged ASCEND; a field of small chips; price tag; idle light', evidence: 'huawei|ascend|chips?', hero: true, Comp: AscendChip, events: ascendChipEvents});
register({id: 'ep009.remote-link', describes: 'Laptop in China, dotted link over the sea to server racks abroad; packets fly; a door can slam across', evidence: 'rent\\w*|log in|data cent(?:er|re)s?|remote|abroad|servers?', hero: true, Comp: RemoteLink, events: remoteLinkEvents});
register({id: 'ep009.license-form', describes: 'Export licence form whose boxes tick and a verdict stamps; a pile of approval slips', evidence: 'licen[cs]es?|licen[cs]ing|rules?|approvals?|approved', hero: true, Comp: LicenseForm, events: licenseFormEvents});
register({id: 'ep009.fab', describes: 'Chip factory with saw-tooth roof and a wafer conveyor; shutter, reject bin, empty bay', evidence: 'fabs?|foundr(?:y|ies)|chip factor(?:y|ies)|smic|production|made|making|make', hero: true, Comp: Fab, events: fabEvents});
register({id: 'ep009.hbm-stack', describes: 'Thin memory layers stacking beside a chip die; a banned crate; a server box hiding stacks', evidence: 'memory|hbm|stacked|stacks?', hero: true, Comp: HbmStack, events: hbmStackEvents});
register({id: 'ep009.superpod', describes: 'Rows of cabinets filling with chips, cables drawing on, cluster glow, power meter', evidence: 'cluster|superpod|wires?|thousands?|systems?|racks?|power', hero: true, Comp: Superpod, events: superpodEvents});
register({id: 'ep009.cuda-wall', describes: 'Wall of code-line bricks rising up a 2007-2026 year ruler', evidence: 'cuda|software|code|programs?', hero: true, Comp: CudaWall, events: cudaWallEvents});
register({id: 'ep009.dutch-machine', describes: 'Lithography machine behind a crimson barrier with a BARRED tag', evidence: 'dutch|chipmaking machines?|machines?', hero: true, Comp: DutchMachine, events: dutchMachineEvents});
