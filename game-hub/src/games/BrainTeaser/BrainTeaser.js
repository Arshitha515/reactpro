import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GameLanding from './GameLanding';
import QuizGame from './QuizGame';
import './BrainTeaser.css';

const BrainTeaser = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);
  const navigate = useNavigate();

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
  };

  const exitGame = () => {
    setGameStarted(false);
    navigate('/knowledge');
  };

  return (
    <div className="brain-teaser-container">
      {!gameStarted ? (
        <GameLanding onStartGame={startGame} onExit={() => navigate('/knowledge')} />
      ) : (
        <QuizGame score={score} setScore={setScore} onExit={exitGame} />
      )}
    </div>
  );
};

export default BrainTeaser;