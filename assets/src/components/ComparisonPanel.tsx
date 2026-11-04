import {useCurrentFrame} from 'remotion';

import {fonts} from '../design/typography';
import {palette, radii, spacing} from '../design/tokens';
import {fadeIn, slideUp} from '../utils/animation';
import {Panel, PanelLabel} from './Panel';

export const ComparisonPanel = ({
  title,
  leftTitle,
  rightTitle,
  leftItems,
  rightItems,
}: {
  title: string;
  leftTitle: string;
  rightTitle: string;
  leftItems: string[];
  rightItems: string[];
}) => {
  const frame = useCurrentFrame();

  const renderColumn = (heading: string, items: string[], tone: 'left' | 'right') => {
    const isRight = tone === 'right';

    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          padding: `${spacing.sm}px 20px`,
          borderRadius: radii.control,
          background: isRight ? palette.elevated : palette.inset,
          border: `1px solid ${isRight ? palette.borderStrong : palette.border}`,
        }}
      >
        <div
          style={{
            color: isRight ? palette.text : palette.textMute,
            fontFamily: fonts.mono,
            fontSize: 18,
            letterSpacing: '0.02em',
            paddingBottom: 12,
            borderBottom: `1px solid ${palette.border}`,
          }}
        >
          {heading}
        </div>
        <div style={{display: 'flex', flexDirection: 'column'}}>
          {items.map((item, index) => {
            const start = 10 + index * 4;
            const opacity = fadeIn(frame, start, 10);
            const shift = slideUp(frame, start, 8, 10);

            return (
              <div
                key={item}
                style={{
                  color: isRight ? palette.text : palette.textDim,
                  fontFamily: fonts.body,
                  fontSize: 22,
                  lineHeight: 1.35,
                  padding: '12px 0',
                  borderBottom: index === items.length - 1 ? 'none' : `1px solid ${palette.border}`,
                  opacity,
                  transform: `translateY(${shift}px)`,
                }}
              >
                {item}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <Panel
      style={{
        height: '100%',
        padding: `28px 28px ${spacing.md}px`,
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.md,
      }}
    >
      <PanelLabel>{title}</PanelLabel>
      <div style={{display: 'flex', gap: spacing.md, flex: 1}}>
        {renderColumn(leftTitle, leftItems, 'left')}
        {renderColumn(rightTitle, rightItems, 'right')}
      </div>
    </Panel>
  );
};
