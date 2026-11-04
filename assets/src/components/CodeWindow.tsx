import {useCurrentFrame} from 'remotion';

import {fonts} from '../design/typography';
import {palette, spacing} from '../design/tokens';
import {fadeIn, slideRight} from '../utils/animation';
import {Panel, PanelLabel} from './Panel';

export const CodeWindow = ({
  title,
  language,
  lines,
  highlight,
}: {
  title: string;
  language: string;
  lines: string[];
  highlight?: number[];
}) => {
  const frame = useCurrentFrame();
  const highlighted = new Set(highlight ?? []);

  return (
    <Panel
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: spacing.md,
          padding: '20px 28px',
          borderBottom: `1px solid ${palette.border}`,
        }}
      >
        <PanelLabel>{title}</PanelLabel>
        <PanelLabel style={{color: palette.textMute}}>{language}</PanelLabel>
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          padding: `${spacing.sm}px 0`,
        }}
      >
        {lines.map((line, index) => {
          const localStart = 6 + index * 4;
          const opacity = fadeIn(frame, localStart, 10);
          const shift = slideRight(frame, localStart, 6, 10);
          const isHot = highlighted.has(index);

          return (
            <div
              key={`${index}-${line}`}
              style={{
                display: 'grid',
                gridTemplateColumns: '56px 1fr',
                alignItems: 'start',
                gap: spacing.md,
                opacity,
                transform: `translateX(${shift}px)`,
                padding: '8px 28px',
                background: isHot ? palette.elevated : 'transparent',
                boxShadow: isHot ? `inset 2px 0 0 ${palette.accent}` : 'none',
              }}
            >
              <div
                style={{
                  color: palette.textMute,
                  fontFamily: fonts.mono,
                  fontSize: 18,
                  lineHeight: 1.6,
                  textAlign: 'right',
                }}
              >
                {index + 1}
              </div>
              <div
                style={{
                  color: isHot ? palette.text : palette.textDim,
                  fontFamily: fonts.mono,
                  fontSize: 22,
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {line || ' '}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
};
