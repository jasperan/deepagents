import {AbsoluteFill} from 'remotion';

import {palette} from '../design/tokens';

// Flat graphite with a single neutral tone shift at the top. No wash, no blobs, no grid.
export const SceneBackdrop = () => {
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${palette.bgTop} 0%, ${palette.bg} 60%)`,
      }}
    />
  );
};
