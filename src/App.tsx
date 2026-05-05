import React from 'react';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route, Redirect } from 'react-router-dom';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import './theme/variables.css';

import { GameProvider } from './context/GameContext';
import Home from './pages/Home/Home';
import Setup from './pages/Setup/Setup';
import Game from './pages/Game/Game';
import Result from './pages/Result/Result';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <GameProvider>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route exact path="/home" component={Home} />
          <Route exact path="/setup" component={Setup} />
          <Route exact path="/game" component={Game} />
          <Route exact path="/result" component={Result} />
          <Redirect exact from="/" to="/home" />
        </IonRouterOutlet>
      </IonReactRouter>
    </GameProvider>
  </IonApp>
);

export default App;
