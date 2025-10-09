import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GameLanding from './GameLanding';
import GameBoard from './GameBoard';
import './SnakesLadder.css';

const SnakesLadder = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [playerPosition, setPlayerPosition] = useState(1);
  const navigate = useNavigate();

  const startGame = () => {
    setGameStarted(true);
  };

  const exitGame = () => {
    setGameStarted(false);
    setPlayerPosition(1);
  };

  return (
    <div className="snakes-ladder-container">
      {!gameStarted ? (
        <GameLanding onStartGame={startGame} onExit={() => navigate('/entertainment')} />
      ) : (
        <GameBoard 
          playerPosition={playerPosition}
          setPlayerPosition={setPlayerPosition}
          onExit={exitGame}
        />
      )}
    </div>
  );
};

export default SnakesLadder;