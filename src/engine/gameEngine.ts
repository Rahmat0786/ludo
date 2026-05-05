import { GameState } from './types';
import { SAFE_SQUARES, PLAYER_START } from './constants';
import { computeNextPosition } from './boardHelpers';

/**
 * Returns list of token indices that can legally move given the current game state and dice value.
 */
export function getLegalMoves(state: GameState, diceValue: number): number[] {
  const player = state.players[state.currentPlayerIndex];
  const legal: number[] = [];

  for (let i = 0; i < state.tokensPerPlayer; i++) {
    const token = player.tokens[i];
    if (token.kind === 'FINISHED') continue;

    const nextPos = computeNextPosition(player.index, token, diceValue);
    if (nextPos === null) continue;

    // Check if destination is blocked by opponent stack of 2+
    if (nextPos.kind === 'TRACK') {
      const opponentsByPlayer: Record<number, number> = {};
      for (const p of state.players) {
        if (p.index === player.index || !p.active) continue;
        const count = p.tokens.filter(
          t => t.kind === 'TRACK' && (t as { kind: 'TRACK'; index: number }).index === nextPos.index
        ).length;
        if (count > 0) opponentsByPlayer[p.index] = count;
      }
      if (Object.values(opponentsByPlayer).some(c => c >= 2)) continue;
    }

    legal.push(i);
  }

  return legal;
}

/**
 * Returns new GameState after moving token tokenIndex for the current player.
 */
export function applyMove(
  state: GameState,
  tokenIndex: number,
  diceValue: number
): GameState {
  const player = state.players[state.currentPlayerIndex];
  const currentPos = player.tokens[tokenIndex];
  const nextPos = computeNextPosition(player.index, currentPos, diceValue);
  if (!nextPos) return state;

  // Deep clone
  let newState: GameState = JSON.parse(JSON.stringify(state));
  const newPlayer = newState.players[state.currentPlayerIndex];
  newPlayer.tokens[tokenIndex] = nextPos;
  newState.lastCapture = null;

  if (nextPos.kind === 'FINISHED') {
    newPlayer.finishedCount = newPlayer.tokens.filter(t => t.kind === 'FINISHED').length;
  }

  // Handle captures (only on main track, not on safe squares)
  if (nextPos.kind === 'TRACK') {
    const isSafe =
      SAFE_SQUARES.has(nextPos.index) ||
      nextPos.index === PLAYER_START[player.index];

    if (!isSafe) {
      for (let pi = 0; pi < newState.players.length; pi++) {
        if (pi === state.currentPlayerIndex) continue;
        const opponent = newState.players[pi];
        if (!opponent.active) continue;

        const opTokensAtSquare = opponent.tokens.filter(
          t => t.kind === 'TRACK' && (t as { kind: 'TRACK'; index: number }).index === nextPos.index
        );

        if (opTokensAtSquare.length >= 2) {
          // Block — cannot capture
          break;
        }

        for (let ti = 0; ti < opponent.tokens.length; ti++) {
          const opTok = opponent.tokens[ti];
          if (
            opTok.kind === 'TRACK' &&
            (opTok as { kind: 'TRACK'; index: number }).index === nextPos.index
          ) {
            opponent.tokens[ti] = { kind: 'YARD' };
            newState.lastCapture = { playerIndex: pi, tokenIndex: ti };
            break;
          }
        }
      }
    }
  }

  // Check win
  const winnerIdx = checkWin(newState);
  if (winnerIdx !== null) {
    newState.winner = winnerIdx;
    newState.phase = 'FINISHED';
    if (!newState.finishOrder.includes(winnerIdx)) {
      newState.finishOrder.push(winnerIdx);
    }
  }

  // Determine next turn
  const rolledSix = diceValue === 6;
  if (rolledSix && newState.phase !== 'FINISHED') {
    newState.diceRolled = false;
    newState.diceValue = null;
    newState.legalMoves = [];
  } else if (newState.phase !== 'FINISHED') {
    newState = advanceTurn(newState);
  }

  return newState;
}

/**
 * Advance to the next active player.
 */
export function advanceTurn(state: GameState): GameState {
  const newState: GameState = JSON.parse(JSON.stringify(state));
  newState.diceRolled = false;
  newState.diceValue = null;
  newState.legalMoves = [];
  newState.lastCapture = null;

  let next = (state.currentPlayerIndex + 1) % state.players.length;
  let attempts = 0;

  // Skip inactive players
  while (!newState.players[next].active && attempts < state.players.length) {
    next = (next + 1) % state.players.length;
    attempts++;
  }

  // Skip players who have finished all tokens
  attempts = 0;
  while (
    newState.players[next].finishedCount >= state.tokensPerPlayer &&
    attempts < state.players.length
  ) {
    next = (next + 1) % state.players.length;
    attempts++;
  }

  newState.currentPlayerIndex = next;
  return newState;
}

/**
 * Returns player index who has won (all tokens FINISHED), or null.
 */
export function checkWin(state: GameState): number | null {
  for (const player of state.players) {
    if (!player.active) continue;
    if (player.finishedCount >= state.tokensPerPlayer) {
      return player.index;
    }
  }
  return null;
}
