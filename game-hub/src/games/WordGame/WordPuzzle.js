import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './WordGame.css';

const WordPuzzle = ({ score, setScore, onExit }) => {
  const [currentPuzzle, setCurrentPuzzle] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);

  const puzzles = [
    {
      type: 'anagram',
      question: 'Unscramble the word: RAEHT',
      answer: 'EARTH',
      hint: 'It\'s a planet'
    },
    {
      type: 'missing',
      question: 'Complete the word: C _ M P _ T _ R',
      answer: 'COMPUTER',
      hint: 'You\'re using one now'
    },
    {
      type: 'synonym',
      question: 'Find a synonym for HAPPY',
      answer: 'JOYFUL',
      hint: 'Starts with J'
    }
  ];

  const checkAnswer = () => {
    if (userAnswer.trim().toUpperCase() === puzzles[currentPuzzle].answer) {
      setScore(prev => prev + 15);
      setShowResult('correct');
    } else {
      setShowResult('incorrect');
    }

    setTimeout(() => {
      if (currentPuzzle < puzzles.length - 1) {
        setCurrentPuzzle(prev => prev + 1);
        setUserAnswer('');
        setShowResult(false);
      }
    }, 2000);
  };

  const currentP = puzzles[currentPuzzle];

  return (
    <div className="word-gameplay">
      <header className="game-header">
        <button onClick={onExit} className="exit-game-button">← Exit Game</button>
        <h2>Word Game</h2>
        <div className="score">Score: {score}</div>
      </header>

      <div className="word-area">
        <div className="puzzle-counter">
          Puzzle {currentPuzzle + 1} of {puzzles.length}
        </div>

        <motion.div 
          className="puzzle-card"
          key={currentPuzzle}
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="puzzle-text">{currentP.question}</h3>
          
          <div className="input-section">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className="answer-input"
              disabled={showResult}
            />
            
            <motion.button
              className="submit-button"
              onClick={checkAnswer}
              disabled={showResult || !userAnswer.trim()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Submit Answer
            </motion.button>
          </div>

          {showResult && (
            <motion.div 
              className={`result-message ${showResult}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              {showResult === 'correct' ? 
                '✅ Correct! +15 points' : '❌ Incorrect! The answer was: ' + currentP.answer}
            </motion.div>
          )}

          <div className="hint-section">
            <p className="hint">💡 Hint: {currentP.hint}</p>
          </div>
        </motion.div>

        {currentPuzzle === puzzles.length - 1 && showResult && (
          <motion.div 
            className="game-complete"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <h3>🎉 Game Complete! 🎉</h3>
            <p className="final-score">Final Score: {score}</p>
            <button onClick={onExit} className="exit-game-button large">
              ← Back to Games
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WordPuzzle;