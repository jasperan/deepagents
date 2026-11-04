import {useCurrentFrame} from 'remotion';

import type {TerminalLine} from '../data/videos';
import {fonts} from '../design/typography';
import {motion, palette, spacing} from '../design/tokens';
import {fadeIn, slideUp} from '../utils/animation';
import {Panel, PanelLabel} from './Panel';

const lineColor = (kind: TerminalLine['kind']) => {
  switch (kind) {
    case 'command':
      return palette.text;
    case 'success':
      return palette.ok;
    case 'warning':
      return palette.warn;
    case 'note':
      return palette.textMute;
    default:
      return palette.textDim;
  }
};

// The campaign's one rich moment: a real terminal printout, lit from the top edge,
// with the `›` caret marking the live line.
export const TerminalWindow = ({
  title,
  lines,
}: {
  title: string;
  lines: TerminalLine[];
}) => {
  const frame = useCurrentFrame();
  const caretOn = Math.floor(frame / motion.caretBlinkFrames) % 2 === 0;

  return (
    <Panel
      tone="inset"
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 28px',
          borderBottom: `1px solid ${palette.border}`,
        }}
      >
        <PanelLabel>{title}</PanelLabel>
        <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
          <div style={{width: 6, height: 6, background: palette.ok, borderRadius: 1}} />
          <PanelLabel>live</PanelLabel>
        </div>
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          padding: `${spacing.lg}px 28px`,
        }}
      >
        {lines.map((line, index) => {
          const start = 6 + index * 8;
          const opacity = fadeIn(frame, start, 10);
          const shift = slideUp(frame, start, 8, 10);
          const isCommand = line.kind === 'command';

          return (
            <div
              key={`${index}-${line.text}`}
              style={{
                display: 'grid',
                gridTemplateColumns: '24px 1fr',
                gap: 12,
                padding: '8px 0',
                opacity,
                transform: `translateY(${shift}px)`,
                borderTop: index === 0 ? 'none' : `1px solid ${palette.border}`,
              }}
            >
              <div
                style={{
                  color: isCommand ? palette.accentText : palette.textMute,
                  fontFamily: fonts.mono,
                  fontSize: 22,
                  lineHeight: 1.5,
                }}
              >
                {isCommand ? '›' : ''}
              </div>
              <div
                style={{
                  color: lineColor(line.kind),
                  fontFamily: fonts.mono,
                  fontSize: 22,
                  lineHeight: 1.5,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {line.text}
              </div>
            </div>
          );
        })}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '24px 1fr',
            gap: 12,
            paddingTop: 6,
            opacity: fadeIn(frame, 6 + lines.length * 8, 10),
          }}
        >
          <div style={{color: palette.accentText, fontFamily: fonts.mono, fontSize: 22, lineHeight: 1.5}}>›</div>
          <div
            style={{
              width: 12,
              height: 22,
              marginTop: 6,
              borderRadius: 1,
              background: palette.accent,
              opacity: caretOn ? 0.9 : 0.15,
            }}
          />
        </div>
      </div>
    </Panel>
  );
};
