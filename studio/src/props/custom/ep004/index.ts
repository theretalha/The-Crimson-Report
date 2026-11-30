import {register} from '../registry';
import {Magnet, magnetEvents} from './Magnet';
import {Mine, mineEvents} from './Mine';
import {OxideJars, jarEvents} from './OxideJars';
import {SeparationPlant, plantEvents} from './SeparationPlant';
import {EvMotor, motorEvents} from './EvMotor';
import {FighterJet, jetEvents} from './FighterJet';
import {LicenceForm, formEvents} from './LicenceForm';
import {CarFactory, factoryEvents} from './CarFactory';
import {ContainerShip, shipEvents} from './ContainerShip';
import {Ministry, ministryEvents} from './Ministry';
import {Pentagon, pentagonEvents} from './Pentagon';
import {SummitReadout, readoutEvents} from './SummitReadout';

// EP 004 (China's rare earth clock) custom props. Evidence regexes match episodes/004-china-rare-earth-clock/custom-props.md.
register({id: 'ep004.magnet', describes: 'a grey rare-earth magnet block with field lines and element chips', evidence: 'magnets?|neodymium|praseodymium|dysprosium|terbium|rare earths?|rare earth material', hero: true, Comp: Magnet, events: magnetEvents});
register({id: 'ep004.rare-earth-mine', describes: 'an open-pit mine in terraces with a dump truck and ore piles', evidence: 'mines?|mining|mined|ore|rock|Mountain Pass|rare earths?', hero: true, Comp: Mine, events: mineEvents});
register({id: 'ep004.oxide-jars', describes: 'a shelf of labelled jars of single-metal oxide powder', evidence: 'oxides?|powders?|jars?|dysprosium|terbium|rare earths?', hero: true, Comp: OxideJars, events: jarEvents});
register({id: 'ep004.separation-plant', describes: 'a row of mixing tanks joined by pipes splitting a mixed stream', evidence: 'separation plants?|processing|refining|mixing tanks|tanks|chemistry|separating|rare earths?', hero: true, Comp: SeparationPlant, events: plantEvents});
register({id: 'ep004.ev-motor', describes: 'a cut-away electric motor with a magnet ring around a spinning rotor', evidence: 'electric cars?|motors?|rotors?|carmakers?|cars', hero: true, Comp: EvMotor, events: motorEvents});
register({id: 'ep004.fighter-jet', describes: 'a stealth-style fighter jet banking in with a contrail', evidence: 'fighter jets?|jets?|F-35', hero: true, Comp: FighterJet, events: jetEvents});
register({id: 'ep004.licence-form', describes: 'an export licence form with a rubber stamp hovering or landing', evidence: 'licen[cs]es?|licen[cs]ing|approval|approved|applications?', hero: true, Comp: LicenceForm, events: formEvents});
register({id: 'ep004.car-factory', describes: 'a car assembly line whose belt stops and lamp turns red', evidence: 'car factor(?:y|ies)|factor(?:y|ies)|Explorer|assembly|line|plants?|carmakers?', hero: true, Comp: CarFactory, events: factoryEvents});
register({id: 'ep004.container-ship', describes: 'a container ship stacked with boxes crossing the water', evidence: 'shipments?|shipped|ships?|exports?|cargo|container ships?', hero: true, Comp: ContainerShip, events: shipEvents});
register({id: 'ep004.ministry-building', describes: "China's commerce ministry building with a flag and red banner", evidence: 'commerce ministry|ministry|Beijing', hero: true, Comp: Ministry, events: ministryEvents});
register({id: 'ep004.pentagon', describes: 'the five-sided Pentagon from above with a rule page dropping on it', evidence: 'Pentagon', hero: true, Comp: Pentagon, events: pentagonEvents});
register({id: 'ep004.summit-readout', describes: 'two summit readout pages side by side, one with rare earths ticked, one blank', evidence: 'readouts?|summary|summit|page', hero: true, Comp: SummitReadout, events: readoutEvents});
