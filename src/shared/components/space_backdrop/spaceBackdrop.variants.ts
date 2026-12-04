import { Dimensions } from 'react-native';

const { width: W, height: H } = Dimensions.get('window');
const DIAGONAL = Math.hypot(W, H);

export interface NebulaCloud {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rotation: number;
  color: string;
  opacity: number;
}

export interface MilkyWayBand {
  x: number;
  y: number;
  angle: number;
  length: number;
  thickness: number;
  opacity: number;
}

export interface DistantSun {
  x: number;
  y: number;
  radius: number;
  opacity: number;
}

export interface SouthernCross {
  x: number;
  y: number;
  /** Pixels per unit: the cross's long axis (Gacrux → Acrux) is 1 unit. */
  scale: number;
  rotation: number;
  /** Alpha and Beta Centauri, the "pointers" that lead to the cross. */
  showPointers: boolean;
  /** The Coalsack dark nebula; only visible over the Milky Way. */
  showCoalsack: boolean;
}

export interface BackdropVariant {
  id: string;
  milkyWay?: MilkyWayBand;
  sun?: DistantSun;
  nebulae: NebulaCloud[];
  southernCross?: SouthernCross;
}

export interface CrossStar {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
}

// Unit layout of Crux as seen from the southern hemisphere, Gacrux at the top.
export const CRUX_STARS: CrossStar[] = [
  { id: 'gacrux', x: 0.08, y: 0, size: 2.1, color: '#FFC29E' },
  { id: 'acrux', x: 0, y: 1, size: 2.5, color: '#D6E6FF' },
  { id: 'mimosa', x: -0.4, y: 0.45, size: 2.3, color: '#D6E6FF' },
  { id: 'delta', x: 0.42, y: 0.36, size: 1.7, color: '#E4EEFF' },
  { id: 'epsilon', x: 0.22, y: 0.7, size: 1.2, color: '#FFE2C4' },
];


export const CENTAURI_POINTERS: CrossStar[] = [
  { id: 'beta-cen', x: -1.45, y: 0.62, size: 2.2, color: '#DCE8FF' },
  { id: 'alpha-cen', x: -2.1, y: 0.8, size: 2.7, color: '#FFF1CC' },
];

const VARIANTS: BackdropVariant[] = [
  {
    // A Milky Way band crossing the screen, with the cross sitting in it.
    id: 'milky-way',
    milkyWay: { x: W * 0.5, y: H * 0.48, angle: -62, length: DIAGONAL * 1.3, thickness: 150, opacity: 0.6 },
    nebulae: [
      { x: W * 0.78, y: H * 0.86, rx: 90, ry: 60, rotation: 20, color: '#F472B6', opacity: 0.08 },
    ],
    southernCross: { x: W * 0.78, y: H * 0.12, scale: 62, rotation: -18, showPointers: false, showCoalsack: true },
  },
  {
    // A warm, distant sun glowing from the corner.
    id: 'distant-sun',
    sun: { x: W * 0.94, y: H * 0.08, radius: 190, opacity: 0.75 },
    nebulae: [
      { x: W * 0.08, y: H * 0.88, rx: 150, ry: 90, rotation: -25, color: '#FB923C', opacity: 0.07 },
    ],
  },
  {
    // Soft violet and cyan nebulae drifting in the lower corner.
    id: 'nebula',
    nebulae: [
      { x: W * 0.08, y: H * 0.84, rx: 200, ry: 120, rotation: -22, color: '#A855F7', opacity: 0.15 },
      { x: W * 0.3, y: H * 0.93, rx: 150, ry: 85, rotation: 10, color: '#22D3EE', opacity: 0.09 },
      { x: W * -0.05, y: H * 0.7, rx: 110, ry: 70, rotation: -40, color: '#F472B6', opacity: 0.08 },
    ],
    southernCross: { x: W * 0.84, y: H * 0.13, scale: 58, rotation: 8, showPointers: false, showCoalsack: false },
  },
  {
    // The Southern Cross a little larger, with its pointers, inside the Milky Way.
    id: 'southern-cross',
    milkyWay: { x: W * 0.62, y: H * 0.2, angle: -28, length: DIAGONAL * 1.2, thickness: 120, opacity: 0.38 },
    nebulae: [],
    southernCross: { x: W * 0.76, y: H * 0.1, scale: 70, rotation: 14, showPointers: true, showCoalsack: true },
  },
  {
    // The galaxy low on the horizon, a faint sun and a small nebula above.
    id: 'galactic-horizon',
    milkyWay: { x: W * 0.5, y: H * 0.84, angle: -10, length: DIAGONAL * 1.2, thickness: 130, opacity: 0.5 },
    sun: { x: W * 0.04, y: H * 0.2, radius: 120, opacity: 0.55 },
    nebulae: [
      { x: W * 0.92, y: H * 0.22, rx: 110, ry: 70, rotation: 30, color: '#818CF8', opacity: 0.1 },
    ],
  },
];

export interface BandStar {
  x: number;
  y: number;
  r: number;
  opacity: number;
}

// Approximately normal spread, so the dust thins out towards the band edges.
const gaussian = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

const createBandStars = (band: MilkyWayBand, count: number): BandStar[] =>
  Array.from({ length: count }, () => ({
    x: (Math.random() - 0.5) * band.length * 0.9,
    y: gaussian() * band.thickness * 0.42,
    r: Math.random() * 0.55 + 0.35,
    opacity: Math.random() * 0.45 + 0.15,
  }));

const pickVariant = () => VARIANTS[Math.floor(Math.random() * VARIANTS.length)];

/**
 * Chosen once when the JS bundle loads, so every cold start of the app gets a
 * new sky while all screens in the same session share it.
 */
const SESSION_VARIANT = pickVariant();

export const SESSION_BACKDROP = {
  variant: SESSION_VARIANT,
  bandStars: SESSION_VARIANT.milkyWay ? createBandStars(SESSION_VARIANT.milkyWay, 120) : [],
  width: W,
  height: H,
} as const;
