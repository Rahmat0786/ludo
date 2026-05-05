import React, { useState } from 'react';
import {
  IonPage,
  IonContent,
  IonButton,
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import styles from './Home.module.css';

const Home: React.FC = () => {
  const history = useHistory();
  const [showRules, setShowRules] = useState(false);

  return (
    <IonPage>
      <IonContent fullscreen className={styles.content}>
        <div className={styles.container}>
          <div className={styles.logoArea}>
            <div className={styles.ludoTitle}>
              <span className={styles.l} style={{ color: '#e74c3c' }}>L</span>
              <span className={styles.u} style={{ color: '#27ae60' }}>U</span>
              <span className={styles.d} style={{ color: '#f1c40f' }}>D</span>
              <span className={styles.o} style={{ color: '#2980b9' }}>O</span>
            </div>
            <div className={styles.subtitle}>Classic Board Game</div>
          </div>

          <div className={styles.dicePreview}>🎲</div>

          <div className={styles.buttons}>
            <IonButton
              expand="block"
              size="large"
              className={styles.playBtn}
              onClick={() => history.push('/setup')}
            >
              Play Game
            </IonButton>
            <IonButton
              expand="block"
              fill="outline"
              size="large"
              className={styles.rulesBtn}
              onClick={() => setShowRules(true)}
            >
              How to Play
            </IonButton>
          </div>
        </div>

        <IonModal isOpen={showRules} onDidDismiss={() => setShowRules(false)}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>How to Play Ludo</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setShowRules(false)}>Close</IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <h2>Rules of Ludo</h2>
            <ol>
              <li><strong>Roll to Enter:</strong> Roll a 6 to bring a token out of the yard onto the starting square.</li>
              <li><strong>Extra Turn on 6:</strong> Rolling a 6 grants you an extra roll after your move.</li>
              <li><strong>Movement:</strong> Tokens move clockwise around the board by the dice value.</li>
              <li><strong>Capture:</strong> Land on an opponent's token (on a non-safe square) to send it back to the yard.</li>
              <li><strong>Safe Squares:</strong> Tokens on marked safe squares cannot be captured.</li>
              <li><strong>Home Path:</strong> After passing your home entry, your token enters the colored home path.</li>
              <li><strong>Exact Finish:</strong> You must roll the exact number to reach the home cell.</li>
              <li><strong>Win:</strong> First player to bring all tokens home wins!</li>
              <li><strong>Blocking:</strong> Two tokens of the same color on a square form a block—opponents cannot pass through.</li>
            </ol>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Home;
