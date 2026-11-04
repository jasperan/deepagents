import type {CSSProperties, ReactNode} from 'react';

import {fonts} from '../design/typography';
import {palette, radii} from '../design/tokens';

type PanelTone = 'raised' | 'elevated' | 'inset';

// A plain surface with a hairline. Depth comes from the surface step, never from a shadow.
export const Panel = ({
  children,
  style,
  tone = 'raised',
}: {
  children: ReactNode;
  style?: CSSProperties;
  tone?: PanelTone;
}) => {
  const background = tone === 'inset' ? palette.inset : tone === 'elevated' ? palette.elevated : palette.raised;

  return (
    <div
      style={{
        background,
        border: `1px solid ${palette.border}`,
        borderRadius: radii.panel,
        overflow: 'hidden',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// The one label style for every panel header.
export const PanelLabel = ({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}) => {
  return (
    <div
      style={{
        color: palette.textMute,
        fontFamily: fonts.mono,
        fontSize: 18,
        letterSpacing: '0.02em',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
