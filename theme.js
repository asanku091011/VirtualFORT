// theme.js — FORT App Design System
// Inspired by Ryan Bartel Foundation: warm, grounded, safe, nature-rooted

export const colors = {
  // Core palette — warm forest tones
  background: '#F5F0E8',       // warm cream parchment
  backgroundDeep: '#EDE6D6',   // slightly deeper cream for cards
  surface: '#FFFFFF',
  surfaceWarm: '#FDF8F0',

  // Primary greens — forest/nature safety
  primary: '#3D6B4F',          // deep forest green
  primaryLight: '#5A8C6A',     // mid green
  primaryMuted: '#8BB89A',     // soft sage

  // Accent — warm amber/gold for highlights
  accent: '#C4813A',           // warm amber
  accentLight: '#E8A85A',      // honey gold
  accentSoft: '#F2D4A8',       // very light peach/cream

  // Text
  text: '#2C2416',             // rich dark brown (not harsh black)
  textMuted: '#6B5D4F',        // muted brown
  textLight: '#9E8E7E',        // light brown for subtitles
  textOnDark: '#F5F0E8',       // cream for text on dark backgrounds

  // Button
  button: '#3D6B4F',
  buttonPressed: '#2D5040',

  // Status / UI
  highlight: '#C4813A',
  border: '#D4C8B0',
  shadow: 'rgba(44, 36, 22, 0.12)',

  // Breathe circle
  breatheCircle: '#5A8C6A',
  breatheGlow: 'rgba(90, 140, 106, 0.25)',
};

export const fonts = {
  heading: 'Georgia',           // dignified, warm, accessible
  body: 'Georgia',
  mono: 'Courier New',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
};

export const shadow = {
  card: {
    shadowColor: '#2C2416',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  button: {
    shadowColor: '#2C2416',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
};