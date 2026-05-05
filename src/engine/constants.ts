import { PlayerColor } from './types';

/** 52-square main track. Each player's start index on this track. */
export const PLAYER_START: Record<number, number> = {
  0: 0,   // Red
  1: 13,  // Green
  2: 26,  // Yellow
  3: 39,  // Blue
};

/** Track index at which a player's token turns off into the home path */
export const HOME_PATH_ENTRY: Record<number, number> = {
  0: 50,  // Red enters home path after index 50
  1: 11,  // Green
  2: 24,  // Yellow
  3: 37,  // Blue
};

export const PLAYER_COLORS: PlayerColor[] = ['red', 'green', 'yellow', 'blue'];

export const COLOR_HEX: Record<PlayerColor, string> = {
  red: '#e74c3c',
  green: '#27ae60',
  yellow: '#f1c40f',
  blue: '#2980b9',
};

/** Safe squares on the main 52-track (tokens cannot be captured here) */
export const SAFE_SQUARES: Set<number> = new Set([0, 8, 13, 21, 26, 34, 39, 47]);

export const TRACK_LENGTH = 52;
export const HOME_PATH_LENGTH = 6;

/**
 * The 15×15 board grid uses row/col coordinates.
 * Track goes clockwise: 52 squares total.
 * Standard Ludo board layout.
 */
export const TRACK_CELLS: [number, number][] = [
  // Red start zone row 6 going right: indices 0-5
  [6,1],[6,2],[6,3],[6,4],[6,5],[6,6],
  // Col 6 going up: indices 6-11
  [5,6],[4,6],[3,6],[2,6],[1,6],[0,6],
  // Row 0 col 7: index 12
  [0,7],
  // Col 8 going down rows 0-5: indices 13-18
  [0,8],[1,8],[2,8],[3,8],[4,8],[5,8],
  // Row 6 going right cols 8-13: indices 19-24
  [6,8],[6,9],[6,10],[6,11],[6,12],[6,13],
  // Col 14 going down rows 6-8: indices 25-27
  [6,14],[7,14],[8,14],
  // Row 8 going left cols 13-8: indices 28-33
  [8,13],[8,12],[8,11],[8,10],[8,9],[8,8],
  // Col 8 going down rows 9-14: indices 34-39
  [9,8],[10,8],[11,8],[12,8],[13,8],[14,8],
  // Row 14 col 7: index 40
  [14,7],
  // Col 6 going up rows 14-9: indices 41-46
  [14,6],[13,6],[12,6],[11,6],[10,6],[9,6],
  // Row 8 going left cols 6-2: indices 47-51
  [8,6],[8,5],[8,4],[8,3],[8,2],
];

/** Home path cells for each player [row, col], index 0=entry side..4=near finish */
export const HOME_PATH_CELLS: Record<number, [number, number][]> = {
  0: [[7,1],[7,2],[7,3],[7,4],[7,5],[7,6]],    // Red (row 7 going right)
  1: [[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]],    // Green (col 7 going down)
  2: [[7,13],[7,12],[7,11],[7,10],[7,9],[7,8]], // Yellow (row 7 going left)
  3: [[13,7],[12,7],[11,7],[10,7],[9,7],[8,7]], // Blue (col 7 going up)
};

/** Center cell */
export const CENTER_CELL: [number, number] = [7, 7];

/** Yard cells for each player (4 positions) */
export const YARD_CELLS: Record<number, [number, number][]> = {
  0: [[1,1],[1,3],[3,1],[3,3]],        // Red top-left
  1: [[1,11],[1,13],[3,11],[3,13]],   // Green top-right
  2: [[11,11],[11,13],[13,11],[13,13]], // Yellow bottom-right
  3: [[11,1],[11,3],[13,1],[13,3]],   // Blue bottom-left
};
