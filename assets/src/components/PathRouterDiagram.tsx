import {useCurrentFrame} from 'remotion';

import type {RouterPanel as RouterPanelType} from '../data/videos';
import {fonts} from '../design/typography';
import {palette, spacing} from '../design/tokens';
import {fadeIn} from '../utils/animation';
import {Panel, PanelLabel} from './Panel';

// Reads as a routing table: each target is a group, and the paths that land on it hang under it.
export const PathRouterDiagram = ({
  title,
  targets,
  routes,
  footer,
}: RouterPanelType) => {
  const frame = useCurrentFrame();

  return (
    <Panel
      style={{
        height: '100%',
        padding: `24px 28px 28px`,
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.md,
      }}
    >
      <PanelLabel>{title}</PanelLabel>
      <div style={{display: 'flex', flexDirection: 'column', gap: spacing.sm, flex: 1}}>
        {targets.map((target, targetIndex) => {
          const incoming = routes.filter((route) => route.target === target);
          const groupOpacity = fadeIn(frame, 8 + targetIndex * 6, 10);

          return (
            <div
              key={target}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1.1fr',
                gap: spacing.md,
                paddingTop: 14,
                borderTop: `1px solid ${palette.border}`,
                opacity: groupOpacity,
              }}
            >
              <div
                style={{
                  color: palette.text,
                  fontFamily: fonts.body,
                  fontSize: 24,
                  lineHeight: 1.25,
                  fontWeight: 500,
                }}
              >
                {target}
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                  paddingLeft: 16,
                  borderLeft: `2px solid ${targetIndex === 0 ? palette.accent : palette.borderStrong}`,
                }}
              >
                {incoming.map((route, index) => {
                  const opacity = fadeIn(frame, 12 + targetIndex * 6 + index * 3, 8);

                  return (
                    <div
                      key={`${route.path}-${route.target}-${index}`}
                      style={{
                        color: palette.textDim,
                        fontFamily: fonts.mono,
                        fontSize: 22,
                        lineHeight: 1.5,
                        opacity,
                      }}
                    >
                      {route.path}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      {footer ? (
        <div
          style={{
            color: palette.textDim,
            fontFamily: fonts.body,
            fontSize: 22,
            lineHeight: 1.4,
            paddingTop: spacing.sm,
            borderTop: `1px solid ${palette.border}`,
          }}
        >
          {footer}
        </div>
      ) : null}
    </Panel>
  );
};
