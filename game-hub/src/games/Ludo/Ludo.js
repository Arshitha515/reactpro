import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GameLanding from './GameLanding';
import GameBoard from './GameBoard';
import './Ludo.css';

const Ludo = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const navigate = useNavigate();

  const startGame = () => {
    setGameStarted(true);
  };

  const exitGame = () => {
    setGameStarted(false);
    navigate('/entertainment');
  };

  return (
    <div className="ludo-container">
      {!gameStarted ? (
        <GameLanding onStartGame={startGame} onExit={() => navigate('/entertainment')} />
      ) : (
        <GameBoard onExit={exitGame} />
      )}
    </div>
  );
};

export default Ludo;