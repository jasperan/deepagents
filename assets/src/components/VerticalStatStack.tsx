import {useCurrentFrame} from 'remotion';

import {fonts} from '../design/typography';
import {palette} from '../design/tokens';
import {fadeIn, slideUp} from '../utils/animation';

export const VerticalStatStack = ({chips}: {chips: string[]}) => {
  const frame = useCurrentFrame();

  return (
    <div style={{display: 'flex', flexDirection: 'column'}}>
      {chips.map((chip, index) => {
        const opacity = fadeIn(frame, 10 + index * 4, 10);
        const shift = slideUp(frame, 10 + index * 4, 6, 10);

        return (
          <div
            key={chip}
            style={{
              color: palette.textDim,
              fontFamily: fonts.mono,
              fontSize: 22,
              lineHeight: 1.4,
              padding: '14px 0',
              borderTop: `1px solid ${palette.border}`,
              opacity,
              transform: `translateY(${shift}px)`,
            }}
          >
            {chip}
          </div>
        );
      })}
    </div>
  );
};
