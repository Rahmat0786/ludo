export type PlayerColor = 'red' | 'green' | 'yellow' | 'blue';

export type TokenPosition =
  | { kind: 'YARD' }
  | { kind: 'TRACK'; index: number }
  | { kind: 'HOME_PATH'; index: number }
  | { kind: 'FINISHED' };

export interface Player {
  index: number;
  name: string;
  color: PlayerColor;
  tokens: TokenPosition[];
  active: boolean;
  finishedCount: number;
}

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  diceValue: number | null;
  diceRolled: boolean;
  phase: 'SETUP' | 'PLAYING' | 'FINISHED';
  winner: number | null;
  legalMoves: number[];
  lastCapture: { playerIndex: number; tokenIndex: number } | null;
  tokensPerPlayer: 2 | 4;
  finishOrder: number[];
}

export type GameAction =
  | { type: 'SETUP_GAME'; payload: { players: Player[]; tokensPerPlayer: 2 | 4 } }
  | { type: 'ROLL_DICE'; payload: { value: number } }
  | { type: 'MOVE_TOKEN'; payload: { tokenIndex: number } }
  | { type: 'ADVANCE_TURN' }
  | { type: 'SET_WINNER'; payload: { winner: number } };
