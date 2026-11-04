import {useCurrentFrame} from 'remotion';

import {fonts} from '../design/typography';
import {palette, spacing} from '../design/tokens';
import {fadeIn, slideUp} from '../utils/animation';
import {Panel, PanelLabel} from './Panel';

export const DatabaseTable = ({
  title,
  columns,
  rows,
  highlightRow,
}: {
  title: string;
  columns: string[];
  rows: string[][];
  highlightRow?: number;
}) => {
  const frame = useCurrentFrame();
  const grid = `repeat(${columns.length}, minmax(0, 1fr))`;

  return (
    <Panel
      style={{
        height: '100%',
        padding: `${spacing.md}px 28px`,
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.md,
      }}
    >
      <PanelLabel>{title}</PanelLabel>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: grid,
          gap: spacing.md,
          paddingBottom: 12,
          borderBottom: `1px solid ${palette.borderStrong}`,
        }}
      >
        {columns.map((column) => (
          <div
            key={column}
            style={{
              color: palette.textMute,
              fontFamily: fonts.mono,
              fontSize: 18,
              letterSpacing: '0.02em',
            }}
          >
            {column}
          </div>
        ))}
      </div>
      <div style={{display: 'flex', flexDirection: 'column'}}>
        {rows.map((row, rowIndex) => {
          const start = 8 + rowIndex * 6;
          const opacity = fadeIn(frame, start, 10);
          const shift = slideUp(frame, start, 8, 10);
          const isHot = highlightRow === rowIndex;

          return (
            <div
              key={`${rowIndex}-${row.join('-')}`}
              style={{
                display: 'grid',
                gridTemplateColumns: grid,
                gap: spacing.md,
                padding: '16px 0',
                paddingLeft: isHot ? 14 : 0,
                borderBottom: `1px solid ${palette.border}`,
                background: isHot ? palette.elevated : 'transparent',
                boxShadow: isHot ? `inset 2px 0 0 ${palette.accent}` : 'none',
                opacity,
                transform: `translateY(${shift}px)`,
              }}
            >
              {row.map((cell, cellIndex) => (
                <div
                  key={`${rowIndex}-${cellIndex}-${cell}`}
                  style={{
                    color: isHot ? palette.text : palette.textDim,
                    fontFamily: cellIndex === 0 ? fonts.mono : fonts.body,
                    fontSize: 22,
                    lineHeight: 1.35,
                  }}
                >
                  {cell}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </Panel>
  );
};
