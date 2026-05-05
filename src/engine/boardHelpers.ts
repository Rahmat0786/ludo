import { PLAYER_START, HOME_PATH_ENTRY, TRACK_LENGTH } from './constants';
import { TokenPosition } from './types';

/**
 * Compute next position for a token after rolling diceValue.
 * Returns null if the move is illegal (overshoots home path, etc.).
 */
export function computeNextPosition(
  playerIndex: number,
  currentPos: TokenPosition,
  diceValue: number
): TokenPosition | null {
  if (currentPos.kind === 'FINISHED') return null;

  if (currentPos.kind === 'YARD') {
    if (diceValue !== 6) return null;
    return { kind: 'TRACK', index: PLAYER_START[playerIndex] };
  }

  if (currentPos.kind === 'HOME_PATH') {
    const newIdx = currentPos.index + diceValue;
    if (newIdx === 5) return { kind: 'FINISHED' };
    if (newIdx > 5) return null; // overshot
    return { kind: 'HOME_PATH', index: newIdx };
  }

  // TRACK
  const start = PLAYER_START[playerIndex];
  const entry = HOME_PATH_ENTRY[playerIndex];

  // Steps already taken from player start
  const currentSteps = (currentPos.index - start + TRACK_LENGTH) % TRACK_LENGTH;
  // Total steps to reach home path entry
  const entrySteps = (entry - start + TRACK_LENGTH) % TRACK_LENGTH;

  const newSteps = currentSteps + diceValue;

  if (newSteps > entrySteps) {
    // Enter home path
    const homeSteps = newSteps - entrySteps - 1;
    if (homeSteps === 5) return { kind: 'FINISHED' };
    if (homeSteps > 5) return null;
    return { kind: 'HOME_PATH', index: homeSteps };
  } else if (newSteps === entrySteps) {
    return { kind: 'HOME_PATH', index: 0 };
  } else {
    const newTrackIdx = (currentPos.index + diceValue) % TRACK_LENGTH;
    return { kind: 'TRACK', index: newTrackIdx };
  }
}

/**
 * Get the absolute track index (0–51) for a player given steps from their start.
 */
export function getTrackIndex(playerIndex: number, stepsFromStart: number): number {
  const start = PLAYER_START[playerIndex];
  return (start + stepsFromStart) % TRACK_LENGTH;
}
