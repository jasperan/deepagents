import type {ReactNode} from 'react';

import {useCurrentFrame} from 'remotion';

import type {Panel} from '../data/videos';
import {fonts} from '../design/typography';
import {palette, radii, spacing} from '../design/tokens';
import {fadeIn, slideUp} from '../utils/animation';
import {Panel as PanelSurface, PanelLabel} from './Panel';

const PanelShell = ({title, children}: {title: string; children: ReactNode}) => {
  return (
    <PanelSurface
      style={{
        padding: `24px 24px 28px`,
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.md,
        minHeight: 700,
      }}
    >
      <PanelLabel>{title}</PanelLabel>
      {children}
    </PanelSurface>
  );
};

const CodePanelView = ({panel}: {panel: Extract<Panel, {kind: 'code'}>}) => {
  const frame = useCurrentFrame();
  const highlights = new Set(panel.highlight ?? []);

  return (
    <PanelShell title={panel.title}>
      <div style={{display: 'flex', flexDirection: 'column'}}>
        {panel.lines.slice(0, 6).map((line, index) => {
          const opacity = fadeIn(frame, 6 + index * 4, 10);
          const shift = slideUp(frame, 6 + index * 4, 6, 10);
          const isHot = highlights.has(index);

          return (
            <div
              key={`${index}-${line}`}
              style={{
                display: 'grid',
                gridTemplateColumns: '40px 1fr',
                gap: 12,
                padding: '12px 0',
                paddingLeft: isHot ? 12 : 0,
                borderTop: `1px solid ${palette.border}`,
                background: isHot ? palette.elevated : 'transparent',
                boxShadow: isHot ? `inset 2px 0 0 ${palette.accent}` : 'none',
                opacity,
                transform: `translateY(${shift}px)`,
              }}
            >
              <div style={{color: palette.textMute, fontFamily: fonts.mono, fontSize: 18, lineHeight: 1.6, textAlign: 'right'}}>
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
    </PanelShell>
  );
};

const TerminalPanelView = ({panel}: {panel: Extract<Panel, {kind: 'terminal'}>}) => {
  const frame = useCurrentFrame();

  return (
    <PanelShell title={panel.title}>
      <div style={{display: 'flex', flexDirection: 'column'}}>
        {panel.lines.map((line, index) => {
          const opacity = fadeIn(frame, 6 + index * 6, 10);
          const shift = slideUp(frame, 6 + index * 6, 6, 10);
          const isCommand = line.kind === 'command';
          const color =
            line.kind === 'success'
              ? palette.ok
              : line.kind === 'warning'
                ? palette.warn
                : line.kind === 'note'
                  ? palette.textMute
                  : line.kind === 'command'
                    ? palette.text
                    : palette.textDim;

          return (
            <div
              key={`${index}-${line.text}`}
              style={{
                display: 'grid',
                gridTemplateColumns: '20px 1fr',
                gap: 12,
                padding: '12px 0',
                borderTop: `1px solid ${palette.border}`,
                opacity,
                transform: `translateY(${shift}px)`,
              }}
            >
              <div style={{color: palette.accentText, fontFamily: fonts.mono, fontSize: 22, lineHeight: 1.45}}>
                {isCommand ? '›' : ''}
              </div>
              <div
                style={{
                  color,
                  fontFamily: fonts.mono,
                  fontSize: 22,
                  lineHeight: 1.45,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {line.text}
              </div>
            </div>
          );
        })}
      </div>
    </PanelShell>
  );
};

const CalloutPanelView = ({panel}: {panel: Extract<Panel, {kind: 'callout'}>}) => {
  const frame = useCurrentFrame();

  return (
    <PanelShell title={panel.title}>
      <div
        style={{
          color: palette.text,
          fontFamily: fonts.display,
          fontSize: 44,
          lineHeight: 1.12,
          letterSpacing: '-0.01em',
          fontWeight: 600,
        }}
      >
        {panel.body}
      </div>
      {panel.bullets ? (
        <div style={{display: 'flex', flexDirection: 'column'}}>
          {panel.bullets.map((bullet, index) => {
            const opacity = fadeIn(frame, 8 + index * 4, 10);
            const shift = slideUp(frame, 8 + index * 4, 6, 10);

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
      {panel.stat ? (
        <div
          style={{
            color: palette.accentText,
            fontFamily: fonts.mono,
            fontSize: 22,
            paddingTop: 14,
            borderTop: `1px solid ${palette.border}`,
          }}
        >
          {panel.stat}
        </div>
      ) : null}
    </PanelShell>
  );
};

const TablePanelView = ({panel}: {panel: Extract<Panel, {kind: 'table'}>}) => {
  const frame = useCurrentFrame();

  return (
    <PanelShell title={panel.title}>
      <div style={{display: 'flex', flexDirection: 'column'}}>
        {panel.rows.map((row, index) => {
          const opacity = fadeIn(frame, 8 + index * 4, 10);
          const shift = slideUp(frame, 8 + index * 4, 6, 10);
          const hot = panel.highlightRow === index;

          return (
            <div
              key={`${index}-${row.join('-')}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                padding: '16px 0',
                paddingLeft: hot ? 12 : 0,
                borderTop: `1px solid ${palette.border}`,
                background: hot ? palette.elevated : 'transparent',
                boxShadow: hot ? `inset 2px 0 0 ${palette.accent}` : 'none',
                opacity,
                transform: `translateY(${shift}px)`,
              }}
            >
              {row.map((cell, cellIndex) => (
                <div key={`${cellIndex}-${cell}`} style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                  <div style={{color: palette.textMute, fontFamily: fonts.mono, fontSize: 18, letterSpacing: '0.02em'}}>
                    {panel.columns[cellIndex]}
                  </div>
                  <div
                    style={{
                      color: hot ? palette.text : palette.textDim,
                      fontFamily: cellIndex === 0 ? fonts.mono : fonts.body,
                      fontSize: 22,
                      lineHeight: 1.3,
                    }}
                  >
                    {cell}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </PanelShell>
  );
};

const ComparisonPanelView = ({panel}: {panel: Extract<Panel, {kind: 'comparison'}>}) => {
  const frame = useCurrentFrame();

  const renderBucket = (title: string, items: string[], tone: 'left' | 'right') => {
    const isRight = tone === 'right';

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: '16px 20px',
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
            paddingBottom: 10,
            borderBottom: `1px solid ${palette.border}`,
          }}
        >
          {title}
        </div>
        {items.map((item) => (
          <div
            key={item}
            style={{
              color: isRight ? palette.text : palette.textDim,
              fontFamily: fonts.body,
              fontSize: 22,
              lineHeight: 1.35,
              padding: '12px 0',
            }}
          >
            {item}
          </div>
        ))}
      </div>
    );
  };

  return (
    <PanelShell title={panel.title}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 16, opacity: fadeIn(frame, 6, 10)}}>
        {renderBucket(panel.leftTitle, panel.leftItems, 'left')}
        {renderBucket(panel.rightTitle, panel.rightItems, 'right')}
      </div>
    </PanelShell>
  );
};

const FlowPanelView = ({panel}: {panel: Extract<Panel, {kind: 'flow'}>}) => {
  const frame = useCurrentFrame();

  return (
    <PanelShell title={panel.title}>
      <div style={{display: 'flex', flexDirection: 'column'}}>
        {panel.steps.map((step, index) => {
          const opacity = fadeIn(frame, 8 + index * 4, 10);
          const shift = slideUp(frame, 8 + index * 4, 6, 10);

          return (
            <div
              key={`${step.title}-${index}`}
              style={{
                display: 'grid',
                gridTemplateColumns: '28px 1fr',
                gap: 12,
                padding: '18px 0',
                borderTop: `1px solid ${palette.border}`,
                opacity,
                transform: `translateY(${shift}px)`,
              }}
            >
              <div style={{color: palette.textMute, fontFamily: fonts.mono, fontSize: 18, lineHeight: 1.5}}>
                {String(index + 1).padStart(2, '0')}
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
                <div
                  style={{
                    color: palette.text,
                    fontFamily: fonts.display,
                    fontSize: 30,
                    lineHeight: 1.1,
                    fontWeight: 600,
                  }}
                >
                  {step.title}
                </div>
                <div style={{color: palette.textDim, fontFamily: fonts.body, fontSize: 22, lineHeight: 1.35}}>
                  {step.body}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </PanelShell>
  );
};

const RouterPanelView = ({panel}: {panel: Extract<Panel, {kind: 'router'}>}) => {
  const frame = useCurrentFrame();

  return (
    <PanelShell title={panel.title}>
      <div style={{display: 'flex', flexDirection: 'column'}}>
        {panel.routes.map((route, index) => {
          const opacity = fadeIn(frame, 8 + index * 4, 10);
          const shift = slideUp(frame, 8 + index * 4, 6, 10);

          return (
            <div
              key={`${route.path}-${route.target}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                padding: '16px 0',
                borderTop: `1px solid ${palette.border}`,
                opacity,
                transform: `translateY(${shift}px)`,
              }}
            >
              <div style={{color: palette.textMute, fontFamily: fonts.mono, fontSize: 18}}>{route.path}</div>
              <div style={{color: palette.text, fontFamily: fonts.body, fontSize: 24, lineHeight: 1.15, fontWeight: 500}}>
                {route.target}
              </div>
            </div>
          );
        })}
        {panel.footer ? (
          <div
            style={{
              color: palette.textDim,
              fontFamily: fonts.body,
              fontSize: 22,
              lineHeight: 1.35,
              paddingTop: 16,
              borderTop: `1px solid ${palette.border}`,
            }}
          >
            {panel.footer}
          </div>
        ) : null}
      </div>
    </PanelShell>
  );
};

export const VerticalPanelRenderer = ({panel}: {panel: Panel}) => {
  switch (panel.kind) {
    case 'code':
      return <CodePanelView panel={panel} />;
    case 'terminal':
      return <TerminalPanelView panel={panel} />;
    case 'callout':
      return <CalloutPanelView panel={panel} />;
    case 'table':
      return <TablePanelView panel={panel} />;
    case 'comparison':
      return <ComparisonPanelView panel={panel} />;
    case 'flow':
      return <FlowPanelView panel={panel} />;
    case 'router':
      return <RouterPanelView panel={panel} />;
    default:
      return null;
  }
};
