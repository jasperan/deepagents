import {useCurrentFrame} from 'remotion';

import {fonts} from '../design/typography';
import {palette, spacing} from '../design/tokens';
import {fadeIn, slideUp} from '../utils/animation';
import {Panel, PanelLabel} from './Panel';

export const CalloutPanel = ({
  title,
  body,
  bullets,
  stat,
}: {
  title: string;
  body: string;
  bullets?: string[];
  stat?: string;
}) => {
  const frame = useCurrentFrame();

  return (
    <Panel
      style={{
        height: '100%',
        padding: `28px 28px ${spacing.md}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: spacing.lg,
      }}
    >
      <div style={{display: 'flex', flexDirection: 'column', gap: spacing.md}}>
        <PanelLabel>{title}</PanelLabel>
        <div
          style={{
            color: palette.text,
            fontFamily: fonts.display,
            fontSize: 40,
            lineHeight: 1.15,
            fontWeight: 600,
            letterSpacing: '-0.01em',
          }}
        >
          {body}
        </div>
        {bullets ? (
          <div style={{display: 'flex', flexDirection: 'column'}}>
            {bullets.map((bullet, index) => {
              const start = 10 + index * 5;
              const opacity = fadeIn(frame, start, 10);
              const shift = slideUp(frame, start, 8, 10);

              return (
                <div
                  key={bullet}
                  style={{
                    color: palette.textDim,
                    fontFamily: fonts.body,
                    fontSize: 22,
                    lineHeight: 1.4,
                    padding: '12px 0',
                    borderTop: `1px solid ${palette.border}`,
                    opacity,
                    transform: `translateY(${shift}px)`,
                  }}
                >
                  {bullet}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
      {stat ? (
        <div
          style={{
            color: palette.accentText,
            fontFamily: fonts.mono,
            fontSize: 22,
            letterSpacing: '0.01em',
            paddingTop: spacing.sm,
            borderTop: `1px solid ${palette.border}`,
          }}
        >
          {stat}
        </div>
      ) : null}
    </Panel>
  );
};
