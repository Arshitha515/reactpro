import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GameLanding from './GameLanding';
import WordPuzzle from './WordPuzzle';
import './WordGame.css';

const WordGame = () => {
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
    <div className="word-game-container">
      {!gameStarted ? (
        <GameLanding onStartGame={startGame} onExit={() => navigate('/knowledge')} />
      ) : (
        <WordPuzzle score={score} setScore={setScore} onExit={exitGame} />
      )}
    </div>
  );
};

export default WordGame;