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
import {Pentagon, pentagonEvents} from './Pentagon';
import {WindTurbine, turbineEvents} from './WindTurbine';

// EP 004 (rebuild, owner-edited narration) custom props. Evidence regexes match episodes/004-rare-earth-deadline/custom-props.md.
register({id: 'ep004.magnet', describes: 'a grey rare-earth magnet block with field lines and element chips', evidence: 'magnets?|neodymium|praseodymium|dysprosium|terbium|samarium|rare[ -]earths?|metal', hero: true, Comp: Magnet, events: magnetEvents});
register({id: 'ep004.rare-earth-mine', describes: 'an open-pit mine in terraces with a dump truck and ore piles', evidence: 'mines?|mining|mined|ore|minerals|Mountain Pass|rare[ -]earths?|dig', hero: true, Comp: Mine, events: mineEvents});
register({id: 'ep004.oxide-jars', describes: 'a shelf of labelled jars of single-metal oxide powder', evidence: 'oxides?|powders?|jars?|elements?|neodymium|praseodymium|dysprosium|terbium|samarium|separat\\w*|materials?|rare[ -]earths?', hero: true, Comp: OxideJars, events: jarEvents});
register({id: 'ep004.separation-plant', describes: 'a row of mixing tanks joined by pipes splitting a mixed stream', evidence: 'separation|separat\\w*|processing|refin\\w*|chemical|chemistry|Lynas|infrastructure', hero: true, Comp: SeparationPlant, events: plantEvents});
register({id: 'ep004.ev-motor', describes: 'a cut-away electric motor with a magnet ring around a spinning rotor', evidence: 'electric (?:cars?|motors?|vehicles?)|motors?|copper coils|cars?|Electricity|Movement', hero: true, Comp: EvMotor, events: motorEvents});
register({id: 'ep004.fighter-jet', describes: 'a stealth-style fighter jet banking in with a contrail', evidence: 'fighter jets?|jets?|aircraft|weapons?|military', hero: true, Comp: FighterJet, events: jetEvents});
register({id: 'ep004.licence-form', describes: 'an export licence form with a rubber stamp hovering or landing', evidence: 'licen[cs]es?|licen[cs]ing|approvals?|permission|paperwork|export controls?|export restrictions?|export-control', hero: true, Comp: LicenceForm, events: formEvents});
register({id: 'ep004.car-factory', describes: 'a car assembly line whose belt stops and lamp turns red', evidence: 'factor(?:y|ies)|production|Production lines?|automakers?|manufactur\\w*|car', hero: true, Comp: CarFactory, events: factoryEvents});
register({id: 'ep004.container-ship', describes: 'a container ship stacked with boxes crossing the water', evidence: 'shipments?|shipped|ships?|exports?|supply route|supplier', hero: true, Comp: ContainerShip, events: shipEvents});
register({id: 'ep004.pentagon', describes: 'the five-sided Pentagon from above with a rule page dropping on it', evidence: 'Pentagon|DFARS|Defense Federal|defense contractors?', hero: true, Comp: Pentagon, events: pentagonEvents});
register({id: 'ep004.wind-turbine', describes: 'a three-blade wind turbine that spins up and opens to show its magnet ring', evidence: 'wind turbines?', hero: true, Comp: WindTurbine, events: turbineEvents});
