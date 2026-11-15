// CRT variant style presets & non-terminal screen renderers
// Extracted from @designcodeio/threeui for local use

export type CrtVariant = 'terminal' | 'cinematic' | 'blue-screen' | 'nintendo';

export interface CrtSurface {
  mode: 'buffer' | 'cap' | 'fixed';
  width?: number;
  height?: number;
}

export interface CrtStyle {
  curve: [number, number];
  scanDensity: number;
  scanDepth: number;
  triadCss: number;
  grille: number;
  chroma: number;
  bar: number;
  flicker: number;
  grain: number;
  noise: number;
  vignette: number;
  mono: number;
  gain: number;
  halo: number;
  sheen: [number, number, number];
  room: [number, number, number];
  background: string;
  filtering: 'linear' | 'nearest';
  surface: CrtSurface;
  redrawMs: number;
}

export const CRT_STYLES: Record<CrtVariant, CrtStyle> = {
  terminal: {
    curve: [0.115, 0.165],
    scanDensity: 0.44,
    scanDepth: 0.3,
    triadCss: 3.2,
    grille: 0.34,
    chroma: 1,
    bar: 0.045,
    flicker: 0.028,
    grain: 0.022,
    noise: 0,
    vignette: 0.58,
    mono: 0,
    gain: 1.34,
    halo: 0.1,
    sheen: [0.55, 1, 0.78],
    room: [0.012, 0.03, 0.022],
    background: '#03100a',
    filtering: 'linear',
    surface: { mode: 'buffer' },
    redrawMs: 0,
  },
  cinematic: {
    curve: [0.085, 0.125],
    scanDensity: 0.4,
    scanDepth: 0.22,
    triadCss: 3.6,
    grille: 0.14,
    chroma: 0.7,
    bar: 0.022,
    flicker: 0.02,
    grain: 0.055,
    noise: 0,
    vignette: 0.74,
    mono: 1,
    gain: 1.16,
    halo: 0.2,
    sheen: [0.86, 0.9, 1],
    room: [0.016, 0.016, 0.018],
    background: '#07070a',
    filtering: 'linear',
    surface: { mode: 'cap', width: 1280 },
    redrawMs: 33,
  },
  'blue-screen': {
    curve: [0.13, 0.18],
    scanDensity: 0.46,
    scanDepth: 0.34,
    triadCss: 3,
    grille: 0.3,
    chroma: 1.9,
    bar: 0.055,
    flicker: 0.042,
    grain: 0.038,
    noise: 1,
    vignette: 0.6,
    mono: 0,
    gain: 1.22,
    halo: 0.16,
    sheen: [0.62, 0.76, 1],
    room: [0.014, 0.02, 0.046],
    background: '#050a24',
    filtering: 'linear',
    surface: { mode: 'cap', width: 1600 },
    redrawMs: 96,
  },
  nintendo: {
    curve: [0.07, 0.1],
    scanDensity: 0.34,
    scanDepth: 0.26,
    triadCss: 3.4,
    grille: 0.2,
    chroma: 0.55,
    bar: 0.018,
    flicker: 0.014,
    grain: 0.014,
    noise: 0,
    vignette: 0.46,
    mono: 0,
    gain: 1.2,
    halo: 0.06,
    sheen: [0.72, 0.84, 1],
    room: [0.02, 0.024, 0.04],
    background: '#0a1030',
    filtering: 'nearest',
    surface: { mode: 'fixed', width: 320, height: 180 },
    redrawMs: 16,
  },
};

export type ScreenDrawFn = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void;

export const CRT_SCREENS: Partial<Record<CrtVariant, ScreenDrawFn>> = {
  // terminal variant uses its own built-in typewriter; no external draw fn needed
};
