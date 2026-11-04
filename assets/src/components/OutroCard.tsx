import {useCurrentFrame} from 'remotion';

import {fonts} from '../design/typography';
import {motion, palette, spacing} from '../design/tokens';
import {fadeIn, slideUp} from '../utils/animation';

export const OutroCard = ({
  line,
  badges,
  cta,
}: {
  line: string;
  badges: string[];
  cta: string;
}) => {
  const frame = useCurrentFrame();
  const opacity = fadeIn(frame, 0, 16);
  const shift = slideUp(frame, 0, motion.rise, 16);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.lg,
        opacity,
        transform: `translateY(${shift}px)`,
      }}
    >
      <div
        style={{
          color: palette.text,
          fontFamily: fonts.display,
          fontSize: 88,
          lineHeight: 1.05,
          fontWeight: 600,
          letterSpacing: '-0.02em',
          maxWidth: 1400,
        }}
      >
        {line}
      </div>
      <div
        style={{
          color: palette.textMute,
          fontFamily: fonts.mono,
          fontSize: 22,
          letterSpacing: '0.01em',
          textTransform: 'lowercase',
        }}
      >
        {badges.join('  ·  ')}
      </div>
      <div
        style={{
          color: palette.textDim,
          fontFamily: fonts.body,
          fontSize: 30,
          lineHeight: 1.35,
          maxWidth: 1100,
        }}
      >
        {cta}
      </div>
    </div>
  );
};
