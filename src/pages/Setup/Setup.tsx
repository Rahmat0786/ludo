import React, { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonInput,
  IonLabel,
  IonItem,
  IonSegment,
  IonSegmentButton,
  IonBackButton,
  IonButtons,
  IonRadioGroup,
  IonRadio,
  IonList,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import { PLAYER_COLORS, COLOR_HEX } from '../../engine/constants';
import styles from './Setup.module.css';

const DEFAULT_NAMES = ['Player 1', 'Player 2', 'Player 3', 'Player 4'];

const Setup: React.FC = () => {
  const history = useHistory();
  const { setupGame } = useGame();
  const [playerCount, setPlayerCount] = useState<number>(2);
  const [tokensPerPlayer, setTokensPerPlayer] = useState<2 | 4>(4);
  const [names, setNames] = useState<string[]>([...DEFAULT_NAMES]);

  const handleStart = () => {
    setupGame(playerCount, tokensPerPlayer, names);
    history.push('/game');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Game Setup</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className={styles.content}>
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Number of Players</h3>
          <IonSegment
            value={String(playerCount)}
            onIonChange={(e) => setPlayerCount(Number(e.detail.value))}
            className={styles.segment}
          >
            <IonSegmentButton value="2">
              <IonLabel>2 Players</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="3">
              <IonLabel>3 Players</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="4">
              <IonLabel>4 Players</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </div>

        {playerCount === 2 && (
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Tokens per Player</h3>
            <IonList className={styles.radioList}>
              <IonRadioGroup
                value={String(tokensPerPlayer)}
                onIonChange={(e) => setTokensPerPlayer(Number(e.detail.value) as 2 | 4)}
              >
                <IonItem lines="none">
                  <IonRadio slot="start" value="2" />
                  <IonLabel>2 tokens (Quick game)</IonLabel>
                </IonItem>
                <IonItem lines="none">
                  <IonRadio slot="start" value="4" />
                  <IonLabel>4 tokens (Standard)</IonLabel>
                </IonItem>
              </IonRadioGroup>
            </IonList>
          </div>
        )}

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Player Names</h3>
          {Array.from({ length: playerCount }, (_, i) => (
            <IonItem key={i} className={styles.nameItem}>
              <div
                className={styles.colorDot}
                style={{ backgroundColor: COLOR_HEX[PLAYER_COLORS[i]] }}
              />
              <IonInput
                value={names[i]}
                placeholder={`Player ${i + 1}`}
                onIonInput={(e) => {
                  const newNames = [...names];
                  newNames[i] = String(e.detail.value ?? '');
                  setNames(newNames);
                }}
                className={styles.nameInput}
              />
            </IonItem>
          ))}
        </div>

        <div className={styles.startArea}>
          <IonButton
            expand="block"
            size="large"
            onClick={handleStart}
            className={styles.startBtn}
          >
            Start Game
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Setup;
