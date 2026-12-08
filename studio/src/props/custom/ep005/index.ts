import {register} from '../registry';
// v1 only (disabled Dec 3, 2026: read the v1 narration's absolute line numbers at load time): import {EuvSim, euvEvents} from './sim/EuvSim';
// v1 only (disabled Dec 3, 2026: read the v1 narration's absolute line numbers at load time): import {ImmersionSim, immersionEvents} from './sim/ImmersionSim';
// v1 only (disabled Dec 3, 2026: read the v1 narration's absolute line numbers at load time): import {FleetSim, fleetEvents} from './sim/FleetSim';
// v1 only (disabled Dec 3, 2026: read the v1 narration's absolute line numbers at load time): import {MoneySim, moneyEvents} from './sim/MoneySim';
// v1 only (disabled Dec 3, 2026: read the v1 narration's absolute line numbers at load time): import {PathsSim, pathsEvents} from './sim/PathsSim';
import {KineticNumber, kineticEvents} from './sim/KineticNumber';
import {LithographyRig, lithographyEvents} from './LithographyRig';
import {TinPlasma, tinPlasmaEvents} from './TinPlasma';
import {SiliconWafer, waferEvents} from './SiliconWafer';
import {WaterLens, waterLensEvents} from './WaterLens';
import {ChipFab, chipFabEvents} from './ChipFab';
import {ServiceKit, serviceKitEvents} from './ServiceKit';
import {BillNdaa, billNdaaEvents} from './BillNdaa';
import {EuShield, euShieldEvents} from './EuShield';
import {LicenceForm, licenceFormEvents} from './LicenceForm';
import {
  CartoonEngineer, cartoonEngineerEvents,
  CartoonDiplomats, cartoonDiplomatsEvents,
  CartoonFabCrew, cartoonFabCrewEvents,
} from './CartoonCast';

// EP 005 custom props. Evidence regexes match episodes/005-asml-match-act/custom-props.md.
register({id: 'ep005.lithography-rig', describes: 'an ASML EUV or DUV lithography scanner cabinet with moving wafer stage', evidence: 'lithography|duv|euv|twinscan|scanners?|nxt', hero: true, Comp: LithographyRig, events: lithographyEvents});
register({id: 'ep005.tin-plasma', describes: 'molten tin droplets blasted into 13.5nm plasma with Zeiss mirrors and Cymer module', evidence: 'droplets?|molten tin|tin|plasma|carl zeiss|zeiss|cymer|nanometers?', hero: true, Comp: TinPlasma, events: tinPlasmaEvents});
register({id: 'ep005.silicon-wafer', describes: 'a spinning silicon wafer with etched die grid and pulsing UV exposure', evidence: 'semiconductor wafers?|silicon wafers?|wafers?', hero: true, Comp: SiliconWafer, events: waferEvents});
register({id: 'ep005.water-lens', describes: 'a 193nm DUV lens hovering over an ultrapure water meniscus on a wafer', evidence: 'pure water|water stages?|layer of water|immersion|multi-patterning', hero: true, Comp: WaterLens, events: waterLensEvents});
register({id: 'ep005.chip-fab', describes: 'a semiconductor cleanroom fab building with air ducts and lithography bay', evidence: 'fabs?|foundr(?:y|ies)|chip factor(?:y|ies)|fabrication plants?|clean ?rooms?', hero: true, Comp: ChipFab, events: chipFabEvents});
register({id: 'ep005.service-kit', describes: 'an ASML field engineer service kit, spare parts tray, and wrench', evidence: 'spare parts?|calibration|software updates?|field engineers?|aftermarket servicing|servicing|service crews?|consumables?|wrench', hero: true, Comp: ServiceKit, events: serviceKitEvents});
register({id: 'ep005.bill-ndaa', describes: 'a congressional MATCH Act bill clipped to an NDAA defense budget binder', evidence: 'match act|h\\.r\\. 8170|s\\. 4281|defense bill|defense budget|defense package|defense vote|ndaa|foreign direct product rule', hero: true, Comp: BillNdaa, events: billNdaaEvents});
register({id: 'ep005.eu-shield', describes: 'an EU Blocking Statute and Anti-Coercion 12-star defensive shield', evidence: 'blocking statute|anti-coercion|countermeasures?|legal shields?', hero: true, Comp: EuShield, events: euShieldEvents});
register({id: 'ep005.licence-form', describes: 'a Dutch export licence form with a BLOCKED stamp landing', evidence: 'licen[cs]es?|licen[cs]ing|licen[cs]e forms?', hero: true, Comp: LicenceForm, events: licenceFormEvents});
register({id: 'ep005.cartoon-engineer', describes: 'animated 2D cartoon ASML cleanroom engineer turning a wrench or blocked from servicing', evidence: 'engineers?|makers?|toolmakers?|workers?|staff|maintenance|repair|service|servicing|calibrat.*|wrench|team|experts?', hero: true, Comp: CartoonEngineer, events: cartoonEngineerEvents});
register({id: 'ep005.cartoon-diplomats', describes: 'animated 2D cartoon officials, lawmakers, or trade lawyers debating across a desk or podium', evidence: 'ministers?|lawmakers?|lawyers?|officials?|allies|Europe|European|Washington|Brussels|Congress|Beijing|negotiations|talking|talks|diplomats?|parliament', hero: true, Comp: CartoonDiplomats, events: cartoonDiplomatsEvents});
register({id: 'ep005.cartoon-fab-crew', describes: 'animated 2D cartoon cleanroom technician and moving chip wafer conveyor line', evidence: 'foundr(?:y|ies)|factor(?:y|ies)|fabs?|clean ?rooms?|lines?|chips?|machines?|output|defects|manufacturers?|customers?', hero: true, Comp: CartoonFabCrew, events: cartoonFabCrewEvents});

// ---- motion-design simulations (EP 005 rebuild): one continuous shot that spans several scenes, driven by absolute episode time
// v1 only (disabled Dec 3, 2026: read the v1 narration's absolute line numbers at load time): register({id: 'ep005.euv-sim', describes: 'a live cutaway of the EUV scanner: exterior vs a city bus, tin droplets, two laser pulses, 13.5nm plasma, ellipsoidal collector, mirror chain, wafer', evidence: 'euv|scanners?|cabinet|city bus|bus|nozzle|droplets?|tin|lasers?|plasma|nanometers?|mirrors?|zeiss|wafers?|circuits?|machines?|asml|light box|cymer|frame|clean ?room', hero: true, continuous: true, Comp: EuvSim, events: euvEvents});
// v1 only (disabled Dec 3, 2026: read the v1 narration's absolute line numbers at load time): register({id: 'ep005.immersion-sim', describes: 'DUV water immersion: the blocked EUV puzzle, a drop of water under the 193nm lens, air vs water refraction with total internal reflection, multi-patterning passes on a wafer, cost gauges and die yield map', evidence: 'euv|water|duv|immersion|lithography|ultraviolet|wafers?|scanners?|seven|nanometers?|chips?|foundr(?:y|ies)|multi-patterning|wastes?|yields?|hardware|china|smic|prints?|pure|light|lens|machines?|passes|engineers?', hero: true, continuous: true, Comp: ImmersionSim, events: immersionEvents});
// v1 only (disabled Dec 3, 2026: read the v1 narration's absolute line numbers at load time): register({id: 'ep005.fleet-sim', describes: 'the installed base of DUV scanners in Chinese fabs: arrivals before licensing tightened, bolted bays, mirror drift, laser parts, ASML field-engineer supply line cut, defects, fleet going dark, the MATCH Act cutting the wire', evidence: 'scanners?|duv|immersion|fabs?|foundr(?:y|ies)|chinese|china|chip lines?|cleanrooms?|bolted|toasters?|mirrors?|nanometers?|laser|chambers?|parts|water stages?|calibration|software|engineers?|asml|defects|wafer|lines|halt|wire|match act|licen[cs]ing|shipments?|banned|bans', hero: true, continuous: true, Comp: FleetSim, events: fleetEvents});
// v1 only (disabled Dec 3, 2026: read the v1 narration's absolute line numbers at load time): register({id: 'ep005.money-sim', describes: 'ASML annual report money graphics: net sales donut with the China slice lifting out, the installed-base (servicing) ring, and the JPMorgan downside columns', evidence: 'match act|annual report|net sales|billion|euros?|china|percent|installed base|servicing|spare parts|jpmorgan|downside|revenue|forecast|drop|serious hit|disappears|duv', hero: true, continuous: true, Comp: MoneySim, events: moneyEvents});
// v1 only (disabled Dec 3, 2026: read the v1 narration's absolute line numbers at load time): register({id: 'ep005.paths-sim', describes: 'a decision tree from the December defense vote with three animated outcomes: bill stripped, bill passes with a five-month clock, Brussels reaches for the Blocking Statute', evidence: 'defense|vote|paths?|lobbying|strips?|match act|greer|talking|passes|countdown|spare parts|veldhoven|tokyo|washington|blocking statute|trade fight|brussels|dec(?:ember)?|five-month|allied|export row', hero: true, continuous: true, Comp: PathsSim, events: pathsEvents});
register({id: 'ep005.kinetic', describes: 'a big kinetic figure that counts up and slams in (150 days, five months)', evidence: 'days|hundred|fifty|months?|five|clock|countdown|billion|percent', hero: true, Comp: KineticNumber, events: kineticEvents});
