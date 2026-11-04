import {useCurrentFrame} from 'remotion';

import {fonts} from '../design/typography';
import {palette, radii, spacing} from '../design/tokens';
import {drawProgress, fadeIn, slideUp} from '../utils/animation';
import {Panel, PanelLabel} from './Panel';

export type FlowStep = {
  eyebrow: string;
  title: string;
  body: string;
  tone?: 'oracle' | 'vector' | 'cloud';
};

// The run path: one continuous route line with nodes. The node colour carries state,
// and this is the only place in a scene where hue is allowed.
export const FlowPanel = ({
  title,
  steps,
}: {
  title: string;
  steps: FlowStep[];
}) => {
  const frame = useCurrentFrame();
  const progress = drawProgress(frame, 8, 28);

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
      <div style={{position: 'relative', height: 20, marginTop: spacing.sm}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 9,
            height: 2,
            background: palette.border,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 9,
            height: 2,
            width: `${progress * 100}%`,
            background: palette.accent,
          }}
        />
        {steps.map((step, index) => (
          <div
            key={`node-${step.title}`}
            style={{
              position: 'absolute',
              left: `${((index + 0.5) / steps.length) * 100}%`,
              top: 4,
              width: 12,
              height: 12,
              marginLeft: -6,
              borderRadius: 2,
              background: index === steps.length - 1 && progress > 0.95 ? palette.accent : palette.elevated,
              border: `1px solid ${palette.borderStrong}`,
              opacity: progress >= (index + 0.5) / steps.length ? 1 : 0.4,
            }}
          />
        ))}
      </div>
      <div style={{display: 'flex', gap: spacing.md, flex: 1, alignItems: 'stretch'}}>
        {steps.map((step, index) => {
          const opacity = fadeIn(frame, 8 + index * 6, 10);
          const shift = slideUp(frame, 8 + index * 6, 8, 10);
          const isLast = index === steps.length - 1;

          return (
            <div
              key={`${step.title}-${index}`}
              style={{
                flex: 1,
                minHeight: 240,
                padding: 20,
                borderRadius: radii.control,
                background: isLast ? palette.elevated : palette.inset,
                border: `1px solid ${palette.border}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                opacity,
                transform: `translateY(${shift}px)`,
              }}
            >
              <PanelLabel style={{color: isLast ? palette.accentText : palette.textMute}}>{step.eyebrow}</PanelLabel>
              <div
                style={{
                  color: palette.text,
                  fontFamily: fonts.display,
                  fontSize: 30,
                  lineHeight: 1.12,
                  fontWeight: 600,
                }}
              >
                {step.title}
              </div>
              <div
                style={{
                  color: palette.textDim,
                  fontFamily: fonts.body,
                  fontSize: 22,
                  lineHeight: 1.4,
                }}
              >
                {step.body}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
};
