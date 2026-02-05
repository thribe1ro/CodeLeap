import { useState } from 'react';

import './App.css';

import Signup from './components/SignUp/index'
import MainScreen from './components/MainScreen/index';


function App() {
  const [login, setLogin] = useState(false);

  function onEnter() {
    setLogin(true);
  }

  return (
    <div className="App">
      {!login ? (
        <Signup onEnter={onEnter} />
      ) : (
        <MainScreen />
      )}
      
    </div>
  );
}

export default App;
