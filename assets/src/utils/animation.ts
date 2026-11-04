import {Easing, interpolate} from 'remotion';

// One curve for the whole campaign.
const curve = Easing.bezier(0.22, 1, 0.36, 1);

export const fadeIn = (frame: number, start: number, duration: number) => {
  return interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: curve,
  });
};

// Entering content rises at most a handful of pixels, never flies in.
export const slideUp = (frame: number, start: number, distance: number, duration: number) => {
  return interpolate(frame, [start, start + duration], [distance, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: curve,
  });
};

export const slideRight = (frame: number, start: number, distance: number, duration: number) => {
  return interpolate(frame, [start, start + duration], [-distance, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: curve,
  });
};

// Draws something that explains itself, like the run path on the router diagram.
export const drawProgress = (frame: number, start: number, duration: number) => {
  return interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: curve,
  });
};
