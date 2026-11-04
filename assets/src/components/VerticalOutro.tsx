import {useCurrentFrame} from 'remotion';

import {fonts} from '../design/typography';
import {motion, palette} from '../design/tokens';
import {fadeIn, slideUp} from '../utils/animation';

export const VerticalOutro = ({line, cta}: {line: string; cta: string}) => {
  const frame = useCurrentFrame();
  const opacity = fadeIn(frame, 0, 14);
  const shift = slideUp(frame, 0, motion.rise, 14);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        opacity,
        transform: `translateY(${shift}px)`,
      }}
    >
      <div
        style={{
          color: palette.text,
          fontFamily: fonts.display,
          fontSize: 76,
          lineHeight: 1.02,
          letterSpacing: '-0.02em',
          fontWeight: 600,
        }}
      >
        {line}
      </div>
      <div
        style={{
          color: palette.accentText,
          fontFamily: fonts.mono,
          fontSize: 24,
          letterSpacing: '0.01em',
          paddingTop: 16,
          borderTop: `1px solid ${palette.border}`,
        }}
      >
        {cta}
      </div>
    </div>
  );
};
