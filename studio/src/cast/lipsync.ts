// Lip-sync for cast characters (DIRECTOR-NOTES 76): a per-frame voice loudness list (0-9, from tools/mouth_env.py or a clip
// envelope) becomes a mouth opening 0..1 with a little smoothing, plus a varying round/wide shape so speech never looks robotic.
export const mouthAt = (env: number[], frame: number): {mouth: number; round: number} => {
  const g = (i: number) => (env[Math.max(0, Math.min(env.length - 1, i))] ?? 0) / 9;
  const v = 0.25 * g(frame - 1) + 0.5 * g(frame) + 0.25 * g(frame + 1);
  const mouth = v < 0.12 ? 0 : Math.min(1, 0.15 + v * 0.95);
  const round = 0.5 + 0.5 * Math.sin(frame * 1.7) * Math.cos(frame * 0.63);
  return {mouth, round};
};

// Ready-made looks for generic people (never a real person's likeness; a named caricature only after the photo card, R-REALPIC).
import type {Look} from './Person';
export const LOOKS: Record<string, Look> = {
  researcher: {skin: '#E6B98F', skinD: '#C9956A', hair: '#1B1714', hairStyle: 'neat', shirt: '#D9DEE6', shirtD: '#AEB7C4', glasses: true},
  engineer: {skin: '#C98E62', skinD: '#A66F47', hair: '#231A14', hairStyle: 'messy', shirt: '#3D6E8F', shirtD: '#2C5470', collar: '#3D6E8F'},
  exec: {skin: '#EBC3A0', skinD: '#CC9F7C', hair: '#8D8A86', hairStyle: 'neat', shirt: '#22262E', shirtD: '#14171C', tie: '#C4151C', glasses: true},
  official: {skin: '#D8A57D', skinD: '#B5825B', hair: '#3A2C22', hairStyle: 'neat', shirt: '#2D3A52', shirtD: '#1E2838', tie: '#2F5D8C'},
  analyst: {skin: '#8D5A3C', skinD: '#6E432B', hair: '#16110E', hairStyle: 'bob', shirt: '#7A3B57', shirtD: '#5C2B41', collar: '#F4F1EA'},
  trader: {skin: '#F0C9A8', skinD: '#D2A680', hair: '#6B3E22', hairStyle: 'messy', shirt: '#E7E2D6', shirtD: '#C9C2B2', tie: '#2E9E5E'},
  fabworker: {skin: '#E3B38B', skinD: '#C49068', hair: '#1B1714', hairStyle: 'neat', shirt: '#EEF1F4', shirtD: '#C9D0D8', hood: '#EEF1F4', mask: '#DDE7EE', collar: '#EEF1F4'},
  dockworker: {skin: '#B98059', skinD: '#966141', hair: '#1F1712', hairStyle: 'neat', shirt: '#E07A1F', shirtD: '#B85F12', hardhat: '#F2C230', collar: '#E07A1F'},
};
