/**
 * Sample hands for the Gesture Physics cover, in the format MediaPipe returns:
 * 21 landmarks in normalized coordinates, where index 0 is the wrist.
 */
export type Gesture = 'MOVE' | 'SHOOT' | 'SWING' | 'GRAB';
export type Point = readonly [x: number, y: number];

export const HAND_CONNECTIONS: readonly (readonly [number, number])[] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [5, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [9, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [13, 17],
  [0, 17],
  [17, 18],
  [18, 19],
  [19, 20],
];

const OPEN_PALM: readonly Point[] = [
  [0.5, 0.92],
  [0.38, 0.86],
  [0.28, 0.76],
  [0.2, 0.67],
  [0.13, 0.59],
  [0.37, 0.55],
  [0.33, 0.39],
  [0.31, 0.28],
  [0.29, 0.18],
  [0.48, 0.52],
  [0.47, 0.34],
  [0.46, 0.22],
  [0.455, 0.11],
  [0.58, 0.54],
  [0.6, 0.37],
  [0.61, 0.26],
  [0.62, 0.16],
  [0.67, 0.6],
  [0.72, 0.47],
  [0.75, 0.38],
  [0.775, 0.29],
];

/** Joint positions that differ from the open palm, keyed by landmark index. */
type Pose = Record<number, Point>;

const thumbFolded: Pose = { 2: [0.31, 0.77], 3: [0.36, 0.7], 4: [0.44, 0.67] };
const middleFolded: Pose = { 10: [0.47, 0.41], 11: [0.5, 0.5], 12: [0.49, 0.6] };
const ringFolded: Pose = { 14: [0.6, 0.43], 15: [0.6, 0.52], 16: [0.58, 0.62] };
const pinkyFolded: Pose = { 18: [0.71, 0.5], 19: [0.69, 0.58], 20: [0.655, 0.66] };
const pinch: Pose = {
  2: [0.26, 0.76],
  3: [0.19, 0.67],
  4: [0.165, 0.56],
  6: [0.29, 0.42],
  7: [0.21, 0.43],
  8: [0.17, 0.52],
};

const withPose = (...poses: Pose[]): Point[] => {
  const changes: Pose = Object.assign({}, ...poses);
  return OPEN_PALM.map((point, index) => changes[index] ?? point);
};

export const SAMPLE_HANDS: readonly { id: Gesture; landmarks: readonly Point[] }[] = [
  { id: 'MOVE', landmarks: OPEN_PALM },
  { id: 'SHOOT', landmarks: withPose(thumbFolded, middleFolded, ringFolded, pinkyFolded) },
  { id: 'GRAB', landmarks: withPose(pinch) },
  { id: 'SWING', landmarks: withPose(thumbFolded, middleFolded, ringFolded) },
];
