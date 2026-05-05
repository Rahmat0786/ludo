import React, { useEffect, useRef } from 'react';
import {
  IonPage,
  IonContent,
  IonAlert,
  IonToast,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import Board from '../../components/Board/Board';
import Dice from '../../components/Dice/Dice';
import PlayerPanel from '../../components/PlayerPanel/PlayerPanel';
import { COLOR_HEX } from '../../engine/constants';
import styles from './Game.module.css';

const Game: React.FC = () => {
  const history = useHistory();
  const { state, rollDice, moveToken } = useGame();
  const [showAbandon, setShowAbandon] = React.useState(false);
  const [showCapture, setShowCapture] = React.useState(false);
  const prevCapture = useRef(state.lastCapture);

  useEffect(() => {
    if (state.phase === 'FINISHED' && state.winner !== null) {
      setTimeout(() => history.replace('/result'), 800);
    }
  }, [state.phase, state.winner, history]);

  useEffect(() => {
    if (state.phase === 'SETUP') {
      history.replace('/setup');
    }
  }, [state.phase, history]);

  useEffect(() => {
    if (state.lastCapture && state.lastCapture !== prevCapture.current) {
      setShowCapture(true);
      prevCapture.current = state.lastCapture;
    }
  }, [state.lastCapture]);

  const currentPlayer = state.players[state.currentPlayerIndex];
  if (!currentPlayer) return null;

  const accentColor = COLOR_HEX[currentPlayer.color];

  return (
    <IonPage>
      <IonContent
        fullscreen
        className={styles.content}
        style={{ '--accent': accentColor } as React.CSSProperties}
      >
        <div className={styles.gameLayout}>
          <div className={styles.header} style={{ borderBottomColor: accentColor }}>
            <button
              className={styles.backBtn}
              onClick={() => setShowAbandon(true)}
              aria-label="Back to menu"
            >
              ←
            </button>
            <div className={styles.headerTitle} style={{ color: accentColor }}>
              LUDO
            </div>
            <div className={styles.turnBadge} style={{ backgroundColor: accentColor }}>
              {state.diceValue ? `🎲 ${state.diceValue}` : '🎲'}
            </div>
          </div>

          <div className={styles.boardArea}>
            <Board state={state} onTokenClick={moveToken} />
          </div>

          <div className={styles.bottomArea}>
            <PlayerPanel
              currentPlayer={currentPlayer}
              diceValue={state.diceValue}
              diceRolled={state.diceRolled}
              players={state.players}
              tokensPerPlayer={state.tokensPerPlayer}
            />
            <div className={styles.diceArea}>
              <div className={styles.diceInstruction}>
                {!state.diceRolled
                  ? `${currentPlayer.name}'s turn — Tap to roll!`
                  : state.legalMoves.length > 0
                  ? 'Tap a glowing token to move'
                  : 'No moves available'}
              </div>
              <Dice
                value={state.diceValue}
                disabled={state.diceRolled}
                onRoll={rollDice}
              />
            </div>
          </div>
        </div>

        <IonAlert
          isOpen={showAbandon}
          header="Abandon Game?"
          message="Are you sure you want to quit the current game?"
          buttons={[
            { text: 'Cancel', role: 'cancel', handler: () => setShowAbandon(false) },
            {
              text: 'Quit',
              role: 'destructive',
              handler: () => {
                history.replace('/home');
              },
            },
          ]}
          onDidDismiss={() => setShowAbandon(false)}
        />

        <IonToast
          isOpen={showCapture}
          message="Token captured! 💥"
          duration={1200}
          position="middle"
          color="danger"
          onDidDismiss={() => setShowCapture(false)}
        />
      </IonContent>
    </IonPage>
  );
};

export default Game;
