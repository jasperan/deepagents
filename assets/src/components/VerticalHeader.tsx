import {useCurrentFrame} from 'remotion';

import {fonts} from '../design/typography';
import {motion, palette, spacing} from '../design/tokens';
import {fadeIn, slideUp} from '../utils/animation';
import {padVideoNumber} from '../utils/format';

export const VerticalHeader = ({
  number,
  kicker,
  hook,
  subhook,
}: {
  number: number;
  kicker: string;
  hook: string;
  subhook: string;
}) => {
  const frame = useCurrentFrame();
  const opacity = fadeIn(frame, 0, 14);
  const shift = slideUp(frame, 0, motion.rise, 14);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.md,
        opacity,
        transform: `translateY(${shift}px)`,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: fonts.mono, fontSize: 20, color: palette.textMute}}>
        <span style={{color: palette.accentText}}>{padVideoNumber(number)}</span>
        <span>/ 10</span>
        <span style={{color: palette.borderStrong}}>·</span>
        <span>{kicker}</span>
      </div>
      <div
        style={{
          color: palette.text,
          fontFamily: fonts.display,
          fontSize: 82,
          lineHeight: 1.02,
          letterSpacing: '-0.02em',
          fontWeight: 600,
        }}
      >
        {hook}
      </div>
      <div
        style={{
          color: palette.textDim,
          fontFamily: fonts.body,
          fontSize: 28,
          lineHeight: 1.35,
          maxWidth: 880,
        }}
      >
        {subhook}
      </div>
    </div>
  );
};
