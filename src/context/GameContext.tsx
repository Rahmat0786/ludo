import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { GameState, GameAction, Player } from '../engine/types';
import { getLegalMoves, applyMove, advanceTurn } from '../engine/gameEngine';
import { PLAYER_COLORS } from '../engine/constants';

const initialState: GameState = {
  players: [],
  currentPlayerIndex: 0,
  diceValue: null,
  diceRolled: false,
  phase: 'SETUP',
  winner: null,
  legalMoves: [],
  lastCapture: null,
  tokensPerPlayer: 4,
  finishOrder: [],
};

function createPlayers(count: number, tokensPerPlayer: 2 | 4, names: string[]): Player[] {
  const players: Player[] = [];
  for (let i = 0; i < 4; i++) {
    const active = i < count;
    players.push({
      index: i,
      name: names[i] || `Player ${i + 1}`,
      color: PLAYER_COLORS[i],
      tokens: Array.from({ length: tokensPerPlayer }, () => ({ kind: 'YARD' as const })),
      active,
      finishedCount: 0,
    });
  }
  return players;
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SETUP_GAME': {
      const { players, tokensPerPlayer } = action.payload;
      return {
        ...initialState,
        players,
        tokensPerPlayer,
        phase: 'PLAYING',
        currentPlayerIndex: 0,
        finishOrder: [],
      };
    }

    case 'ROLL_DICE': {
      if (state.diceRolled) return state;
      const { value } = action.payload;
      const legal = getLegalMoves({ ...state, diceValue: value, diceRolled: true }, value);

      if (legal.length === 0) {
        const next = advanceTurn({ ...state, diceValue: value, diceRolled: true, legalMoves: [] });
        return next;
      }

      return {
        ...state,
        diceValue: value,
        diceRolled: true,
        legalMoves: legal,
      };
    }

    case 'MOVE_TOKEN': {
      if (!state.diceRolled || state.diceValue === null) return state;
      const { tokenIndex } = action.payload;
      return applyMove(state, tokenIndex, state.diceValue);
    }

    case 'ADVANCE_TURN': {
      return advanceTurn(state);
    }

    case 'SET_WINNER': {
      return {
        ...state,
        winner: action.payload.winner,
        phase: 'FINISHED',
      };
    }

    default:
      return state;
  }
}

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  setupGame: (playerCount: number, tokensPerPlayer: 2 | 4, names: string[]) => void;
  rollDice: () => void;
  moveToken: (tokenIndex: number) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const setupGame = (playerCount: number, tokensPerPlayer: 2 | 4, names: string[]) => {
    const players = createPlayers(playerCount, tokensPerPlayer, names);
    dispatch({ type: 'SETUP_GAME', payload: { players, tokensPerPlayer } });
  };

  const rollDice = () => {
    if (state.diceRolled) return;
    const value = Math.floor(Math.random() * 6) + 1;
    dispatch({ type: 'ROLL_DICE', payload: { value } });
  };

  const moveToken = (tokenIndex: number) => {
    dispatch({ type: 'MOVE_TOKEN', payload: { tokenIndex } });
  };

  return (
    <GameContext.Provider value={{ state, dispatch, setupGame, rollDice, moveToken }}>
      {children}
    </GameContext.Provider>
  );
};

export function useGame(): GameContextType {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
