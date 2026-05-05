import React, { useMemo } from 'react';
import { GameState } from '../../engine/types';
import {
  SAFE_SQUARES,
  PLAYER_START,
  YARD_CELLS,
  HOME_PATH_CELLS,
  CENTER_CELL,
  TRACK_CELLS,
} from '../../engine/constants';
import Token from '../Token/Token';
import SafeSquareMarker from '../SafeSquareMarker/SafeSquareMarker';
import styles from './Board.module.css';

interface BoardProps {
  state: GameState;
  onTokenClick: (tokenIndex: number) => void;
}

type CellType =
  | 'normal'
  | 'safe'
  | 'player-start-0' | 'player-start-1' | 'player-start-2' | 'player-start-3'
  | 'home-path-0' | 'home-path-1' | 'home-path-2' | 'home-path-3'
  | 'yard-0' | 'yard-1' | 'yard-2' | 'yard-3'
  | 'center'
  | 'blank';

interface CellInfo {
  type: CellType;
  trackIndex?: number;
  homePathIndex?: number;
  playerIndex?: number;
}

interface TokenRender {
  playerIndex: number;
  tokenIndex: number;
  isLegal: boolean;
}

const Board: React.FC<BoardProps> = ({ state, onTokenClick }) => {
  // Build track map: trackIndex -> [row, col]
  const trackMap = useMemo(() => {
    const m = new Map<number, [number, number]>();
    TRACK_CELLS.forEach((rc, idx) => m.set(idx, rc));
    return m;
  }, []);

  // Build cell info grid
  const grid = useMemo(() => {
    const g: CellInfo[][] = Array.from({ length: 15 }, () =>
      Array.from({ length: 15 }, () => ({ type: 'blank' as CellType }))
    );

    // Mark track cells
    trackMap.forEach(([r, c], idx) => {
      const isSafe = SAFE_SQUARES.has(idx);
      const playerStartEntry = Object.entries(PLAYER_START).find(([, si]) => si === idx);
      if (playerStartEntry) {
        const pi = Number(playerStartEntry[0]);
        g[r][c] = { type: `player-start-${pi}` as CellType, trackIndex: idx, playerIndex: pi };
      } else if (isSafe) {
        g[r][c] = { type: 'safe', trackIndex: idx };
      } else {
        g[r][c] = { type: 'normal', trackIndex: idx };
      }
    });

    // Mark home path cells
    for (let pi = 0; pi < 4; pi++) {
      const hpCells = HOME_PATH_CELLS[pi];
      if (hpCells) {
        hpCells.forEach(([r, c], hpIdx) => {
          g[r][c] = { type: `home-path-${pi}` as CellType, homePathIndex: hpIdx, playerIndex: pi };
        });
      }
    }

    // Mark yard cells
    for (let pi = 0; pi < 4; pi++) {
      const yardCells = YARD_CELLS[pi];
      if (yardCells) {
        yardCells.forEach(([r, c]) => {
          g[r][c] = { type: `yard-${pi}` as CellType, playerIndex: pi };
        });
      }
    }

    // Mark center
    const [cr, cc] = CENTER_CELL;
    g[cr][cc] = { type: 'center' };

    return g;
  }, [trackMap]);

  // Build token rendering map: "row,col" -> TokenRender[]
  const cellTokens = useMemo(() => {
    const m = new Map<string, TokenRender[]>();

    state.players.forEach((player) => {
      if (!player.active) return;
      player.tokens.forEach((tok, ti) => {
        let key: string | null = null;

        if (tok.kind === 'TRACK') {
          const rc = trackMap.get(tok.index);
          if (rc) key = `${rc[0]},${rc[1]}`;
        } else if (tok.kind === 'HOME_PATH') {
          const cells = HOME_PATH_CELLS[player.index];
          if (cells && cells[tok.index]) {
            key = `${cells[tok.index][0]},${cells[tok.index][1]}`;
          }
        } else if (tok.kind === 'YARD') {
          const yardCells = YARD_CELLS[player.index];
          if (yardCells) {
            const cell = yardCells[ti % yardCells.length];
            if (cell) key = `${cell[0]},${cell[1]}`;
          }
        }

        if (key) {
          const isLegal =
            state.diceRolled &&
            state.currentPlayerIndex === player.index &&
            state.legalMoves.includes(ti);
          if (!m.has(key)) m.set(key, []);
          m.get(key)!.push({ playerIndex: player.index, tokenIndex: ti, isLegal });
        }
      });
    });

    return m;
  }, [state, trackMap]);

  const getCellBg = (cell: CellInfo): string => {
    switch (cell.type) {
      case 'safe': return '#a8e6cf';
      case 'player-start-0': return '#ffd5d0';
      case 'player-start-1': return '#d0ffd8';
      case 'player-start-2': return '#fffbd0';
      case 'player-start-3': return '#d0e8ff';
      case 'home-path-0': return '#ffb3b3';
      case 'home-path-1': return '#b3ffb3';
      case 'home-path-2': return '#ffff99';
      case 'home-path-3': return '#b3d4ff';
      case 'yard-0': return '#ff9999';
      case 'yard-1': return '#99ff99';
      case 'yard-2': return '#ffff66';
      case 'yard-3': return '#66b3ff';
      case 'center':
        return 'linear-gradient(135deg, #e74c3c 25%, #27ae60 25% 50%, #f1c40f 50% 75%, #2980b9 75%)';
      case 'blank': return '#ddd';
      default: return '#ffffff';
    }
  };

  const renderCell = (row: number, col: number) => {
    const cell = grid[row][col];
    const key = `${row},${col}`;
    const tokens = cellTokens.get(key) || [];
    const bg = getCellBg(cell);

    return (
      <div
        key={key}
        className={`${styles.cell} ${styles[cell.type] || ''}`}
        style={{
          background: bg,
          gridRow: row + 1,
          gridColumn: col + 1,
        }}
      >
        {cell.type === 'safe' && <SafeSquareMarker size={10} />}
        {cell.type === 'center' && <div className={styles.centerStar}>🏆</div>}

        <div
          className={styles.tokenContainer}
          style={{ gap: tokens.length > 1 ? '1px' : '0' }}
        >
          {tokens.map((t) => {
            const player = state.players[t.playerIndex];
            const tokenSize = tokens.length > 1 ? 16 : 22;
            return (
              <Token
                key={`${t.playerIndex}-${t.tokenIndex}`}
                color={player.color}
                label={String(t.tokenIndex + 1)}
                isLegal={t.isLegal}
                size={tokenSize}
                onClick={() => t.isLegal && onTokenClick(t.tokenIndex)}
              />
            );
          })}
        </div>
      </div>
    );
  };

  const cells = [];
  for (let r = 0; r < 15; r++) {
    for (let c = 0; c < 15; c++) {
      cells.push(renderCell(r, c));
    }
  }

  return (
    <div className={styles.boardWrapper}>
      <div className={styles.board}>{cells}</div>
    </div>
  );
};

export default Board;
