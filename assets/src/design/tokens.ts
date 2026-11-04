export const CANVAS = {
  width: 1920,
  height: 1080,
  fps: 30,
  defaultDurationInFrames: 660,
  heroDurationInFrames: 720,
} as const;

export const SOCIAL_CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

// One graphite ramp, a half step cool so the machine room reads steel rather than blue.
export const palette = {
  bg: '#0E1116',
  bgTop: '#151A21',
  raised: '#151A21',
  elevated: '#1D232C',
  inset: '#090C10',
  border: 'rgba(238,242,246,0.08)',
  borderStrong: 'rgba(238,242,246,0.16)',
  text: '#E8EBEF',
  textDim: 'rgba(232,235,239,0.72)',
  textMute: 'rgba(232,235,239,0.48)',
  // Oracle red. `accent` draws rules and fills, `accentText` carries text at 4.5:1 on graphite.
  accent: '#C74634',
  accentText: '#EE6C55',
  ok: '#4CC38A',
  warn: '#E0A94A',
  fail: '#E5484D',
} as const;

// The campaign keeps one accent. A theme now only selects the audio bed.
export type ThemeName = 'oracle' | 'vector' | 'cloud' | 'gold' | 'violet';

export const spacing = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
  xxl: 64,
  xxxl: 96,
} as const;

export const radii = {
  control: 8,
  panel: 16,
} as const;

export const motion = {
  curve: 'cubic-bezier(0.22, 1, 0.36, 1)',
  // Entering elements rise at most this far.
  rise: 10,
  caretBlinkFrames: 15,
} as const;

export const sceneDurations = {
  intro: 132,
  evidence: 168,
  architecture: 168,
  benefits: 132,
  outro: 108,
  transition: 12,
} as const;
