import {loadFont as loadSans} from '@remotion/google-fonts/IBMPlexSans';
import {loadFont as loadMono} from '@remotion/google-fonts/IBMPlexMono';

// One interface family, one partner for code, figures and meta labels.
const sans = loadSans('normal', {
  weights: ['400', '500', '600'],
  subsets: ['latin'],
});

const mono = loadMono('normal', {
  weights: ['400', '500', '600'],
  subsets: ['latin'],
});

export const fonts = {
  body: sans.fontFamily,
  display: sans.fontFamily,
  mono: mono.fontFamily,
} as const;
