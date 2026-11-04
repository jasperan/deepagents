import type {ReactNode} from 'react';

import {AbsoluteFill} from 'remotion';

import {SceneBackdrop} from './SceneBackdrop';
import {fonts} from '../design/typography';
import {palette} from '../design/tokens';

export const VerticalPhoneFrame = ({children}: {children: ReactNode}) => {
  return (
    <AbsoluteFill>
      <SceneBackdrop />
      <AbsoluteFill
        style={{
          padding: '88px 56px 72px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {children}
        <div
          style={{
            position: 'absolute',
            left: 56,
            right: 56,
            bottom: 32,
            display: 'flex',
            justifyContent: 'space-between',
            color: palette.textMute,
            fontFamily: fonts.mono,
            fontSize: 16,
            letterSpacing: '0.01em',
          }}
        >
          <span>deepagents-oracle</span>
          <span>9:16</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
