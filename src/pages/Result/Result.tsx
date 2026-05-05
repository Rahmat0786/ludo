import React from 'react';
import {
  IonPage,
  IonContent,
  IonButton,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import { COLOR_HEX } from '../../engine/constants';
import styles from './Result.module.css';

const MEDALS = ['🥇', '🥈', '🥉', '4️⃣'];

const Result: React.FC = () => {
  const history = useHistory();
  const { state } = useGame();

  if (state.phase !== 'FINISHED' || state.winner === null) {
    history.replace('/home');
    return null;
  }

  const winner = state.players[state.winner];
  const activePlayers = state.players.filter(p => p.active);

  const ranked = [...state.finishOrder.map(idx => state.players[idx])];
  const remaining = activePlayers
    .filter(p => !state.finishOrder.includes(p.index))
    .sort((a, b) => b.finishedCount - a.finishedCount);
  const allRanked = [...ranked, ...remaining];

  return (
    <IonPage>
      <IonContent fullscreen className={styles.content}>
        <div className={styles.container}>
          <div className={styles.winnerSection}>
            <div className={styles.trophy}>🏆</div>
            <div className={styles.winnerLabel}>Winner!</div>
            <div
              className={styles.winnerName}
              style={{ color: COLOR_HEX[winner.color] }}
            >
              {winner.name}
            </div>
            <div
              className={styles.winnerBadge}
              style={{ backgroundColor: COLOR_HEX[winner.color] }}
            >
              {winner.color.toUpperCase()}
            </div>
          </div>

          <div className={styles.scoreboard}>
            <h3 className={styles.scoreTitle}>Final Rankings</h3>
            {allRanked.map((player, rank) => (
              <div key={player.index} className={styles.rankRow}>
                <span className={styles.medal}>{MEDALS[rank] || `${rank + 1}.`}</span>
                <div
                  className={styles.rankColor}
                  style={{ backgroundColor: COLOR_HEX[player.color] }}
                />
                <span className={styles.rankName}>{player.name}</span>
                <span className={styles.rankTokens}>
                  {player.finishedCount}/{state.tokensPerPlayer} tokens home
                </span>
              </div>
            ))}
          </div>

          <div className={styles.actions}>
            <IonButton
              expand="block"
              size="large"
              className={styles.playAgainBtn}
              onClick={() => history.replace('/setup')}
            >
              Play Again
            </IonButton>
            <IonButton
              expand="block"
              fill="outline"
              size="large"
              className={styles.menuBtn}
              onClick={() => history.replace('/home')}
            >
              Main Menu
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Result;
