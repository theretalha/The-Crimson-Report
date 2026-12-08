import {register} from '../registry';
import {HearingRoom, hearingRoomEvents} from './HearingRoom';
import {PressStatement, pressStatementEvents} from './PressStatement';
import {GpuCard, gpuCardEvents} from './GpuCard';
import {ChipRoute, chipRouteEvents} from './ChipRoute';
import {SupplyChain, supplyChainEvents} from './SupplyChain';
import {DinnerTable, dinnerTableEvents} from './DinnerTable';
import {ClassifiedMemo, classifiedMemoEvents} from './ClassifiedMemo';
import {NoSellList, noSellListEvents} from './NoSellList';
import {Boardroom, boardroomEvents} from './Boardroom';

// EP 008 custom props. Evidence regexes match episodes/008-nvidia-senate-hearing/custom-props.md.
register({id: 'ep008.hearing-room', describes: 'Flat Senate hearing room: raised dais with name plates, witness table, microphone', evidence: 'senate|hearing|senators?|committee|hearing room', hero: true, Comp: HearingRoom, events: hearingRoomEvents});
register({id: 'ep008.press-statement', describes: 'One-page company statement with a NORMAL stamp and a crossed NOT DISCLOSED strip', evidence: 'statement|described|normal|representative', hero: true, Comp: PressStatement, events: pressStatementEvents});
register({id: 'ep008.gpu-card', describes: 'Graphics card with spinning fans; a cluster grid of cards', evidence: 'graphics cards?|chips?|parallel-processing|video games?|computing', hero: true, Comp: GpuCard, events: gpuCardEvents});
register({id: 'ep008.chip-route', describes: 'Chip route: factory, truck, relay warehouse, a final box with a ? that drifts', evidence: 'chips?|supply chains?|sold|installed|data center|diverted|diversion|smuggled|distribution|controlling', hero: true, Comp: ChipRoute, events: chipRouteEvents});
register({id: 'ep008.supply-chain', describes: 'Chain of boxes that adds layers one by one; the last blurs into ?', evidence: 'manufacturer|subsidiaries|distributors|cloud providers|layers|supply chain', hero: true, Comp: SupplyChain, events: supplyChainEvents});
register({id: 'ep008.dinner-table', describes: 'Round dinner table with name tags, glasses clinking', evidence: 'dinner|cloud customers|gathering|salespeople', hero: true, Comp: DinnerTable, events: dinnerTableEvents});
register({id: 'ep008.classified-memo', describes: 'Classified memo with a CLASSIFIED band, redaction bars, highlighter', evidence: 'intelligence|officials|concerns|classified', hero: true, Comp: ClassifiedMemo, events: classifiedMemoEvents});
register({id: 'ep008.no-sell-list', describes: 'Ledger page; a company row is stamped and struck off', evidence: 'no-sell list|placed', hero: true, Comp: NoSellList, events: noSellListEvents});
register({id: 'ep008.boardroom', describes: 'Boardroom table with chairs, one empty; a folder slides to it', evidence: 'board|governance|disclosed|volunteered', hero: true, Comp: Boardroom, events: boardroomEvents});
