import React from 'react';
import {Ep004Canvas, Ep004Map, Ep004Parallax} from './Ep004Scenes';
import {Ep005CallMap, Ep005Veldhoven, Ep005Light, Ep005Cymer, Ep005Fleet, Ep005Wire, Ep005Clock, Ep005Paths, Ep005Floor} from './Ep005Scenes';
import {Ep008Canvas, Ep008Map, Ep008Parallax, Ep008Courtroom, Ep008ClipCourt} from './Ep008Scenes';
import {Ep009Host, Ep009Stock, Ep009Canvas, Ep009Map, Ep009Parallax} from './Ep009Scenes';
import {Ep010Canvas, Ep010Map, Ep010Parallax, Ep010Journey, Ep010Host} from './Ep010Scenes';
import {PBoard, PMap, PParallax} from './PortraitScenes';
import {ActedScene} from '../cast/ActedScene';
import type {Scene} from '../types';

// Technique scenes (template: 'component'). Add one line per component; never reuse a component whose beats belong to another episode's narration.
export const SCENE_COMPONENTS: Record<string, React.FC<{scene: any}>> = {
  'ep004.canvas': Ep004Canvas,
  'ep004.map': Ep004Map,
  'ep004.parallax': Ep004Parallax,
  'ep005.callmap': Ep005CallMap, 'ep005.veldhoven': Ep005Veldhoven, 'ep005.light': Ep005Light, 'ep005.cymer': Ep005Cymer, 'ep005.fleet': Ep005Fleet,
  'ep008.canvas': Ep008Canvas, 'ep008.map': Ep008Map, 'ep008.parallax': Ep008Parallax, 'ep008.courtroom': Ep008Courtroom, 'ep008.clipcourt': Ep008ClipCourt,
  'ep009.host': Ep009Host, 'ep009.stock': Ep009Stock, 'ep009.canvas': Ep009Canvas, 'ep009.map': Ep009Map, 'ep009.parallax': Ep009Parallax,
  'ep010.canvas': Ep010Canvas, 'ep010.map': Ep010Map, 'ep010.parallax': Ep010Parallax, 'ep010.journey': Ep010Journey, 'ep010.host': Ep010Host,
  'cast.acted': ActedScene as any,   // acted cartoon scenes from EP 011 (DIRECTOR-NOTES 76, src/cast/README.md)
  'p.map': PMap, 'p.board': PBoard, 'p.parallax': PParallax,
  'ep005.wire': Ep005Wire, 'ep005.clock': Ep005Clock, 'ep005.paths': Ep005Paths, 'ep005.floor': Ep005Floor,
};
