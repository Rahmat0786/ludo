import React from 'react';
import { Player } from '../../engine/types';
import { COLOR_HEX } from '../../engine/constants';
import styles from './PlayerPanel.module.css';

interface PlayerPanelProps {
  currentPlayer: Player;
  diceValue: number | null;
  diceRolled: boolean;
  players: Player[];
  tokensPerPlayer: number;
}

const PlayerPanel: React.FC<PlayerPanelProps> = ({
  currentPlayer,
  players,
  tokensPerPlayer,
}) => {
  return (
    <div className={styles.panel}>
      <div className={styles.turnInfo}>
        <div
          className={styles.colorBar}
          style={{ backgroundColor: COLOR_HEX[currentPlayer.color] }}
        />
        <div className={styles.turnText}>
          <span className={styles.turnLabel}>Current Turn</span>
          <span
            className={styles.playerName}
            style={{ color: COLOR_HEX[currentPlayer.color] }}
          >
            {currentPlayer.name}
          </span>
        </div>
        <div className={styles.progressArea}>
          {Array.from({ length: tokensPerPlayer }, (_, i) => {
            const token = currentPlayer.tokens[i];
            const finished = token?.kind === 'FINISHED';
            return (
              <div
                key={i}
                className={`${styles.tokenDot} ${finished ? styles.finished : ''}`}
                style={{
                  backgroundColor: finished
                    ? COLOR_HEX[currentPlayer.color]
                    : 'transparent',
                  borderColor: COLOR_HEX[currentPlayer.color],
                }}
              />
            );
          })}
        </div>
      </div>

      <div className={styles.scoreboard}>
        {players.filter(p => p.active).map(p => (
          <div key={p.index} className={styles.playerScore}>
            <div
              className={styles.scoreDot}
              style={{ backgroundColor: COLOR_HEX[p.color] }}
            />
            <span className={styles.scoreName}>{p.name.split(' ')[0]}</span>
            <span className={styles.scoreCount}>
              {p.finishedCount}/{tokensPerPlayer}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlayerPanel;
