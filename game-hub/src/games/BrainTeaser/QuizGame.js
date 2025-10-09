import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './BrainTeaser.css';

const QuizGame = ({ score, setScore, onExit }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: "What has keys but can't open locks?",
      options: ["Piano", "Door", "Computer", "Map"],
      correct: 0
    },
    {
      question: "I speak without a mouth and hear without ears. What am I?",
      options: ["Echo", "Wind", "Radio", "Thought"],
      correct: 0
    },
    {
      question: "What gets wet while drying?",
      options: ["Towel", "Hair", "Ground", "Clothes"],
      correct: 0
    }
  ];

  const handleAnswer = (answerIndex) => {
    if (showResult) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(prev => prev + 10);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      }
    }, 1500);
  };

  const currentQ = questions[currentQuestion];

  return (
    <div className="quiz-gameplay">
      <motion.header 
        className="game-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.button 
          onClick={onExit} 
          className="exit-game-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ← Exit Game
        </motion.button>
        <h2>Brain Teaser</h2>
        <motion.div 
          className="score"
          key={score}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500 }}
        >
          Score: {score}
        </motion.div>
      </motion.header>

      <div className="quiz-area">
        <motion.div 
          className="question-counter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Question {currentQuestion + 1} of {questions.length}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div 
            className="question-card"
            key={currentQuestion}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <h3 className="question-text">{currentQ.question}</h3>
            
            <div className="options-container">
              {currentQ.options.map((option, index) => (
                <motion.button
                  key={index}
                  className={`option-button ${
                    showResult && selectedAnswer === index 
                      ? index === currentQ.correct 
                        ? 'correct' 
                        : 'incorrect'
                      : ''
                  } ${showResult ? 'disabled' : ''}`}
                  onClick={() => handleAnswer(index)}
                  disabled={showResult}
                  whileHover={{ scale: showResult ? 1 : 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1, type: "spring" }}
                >
                  {option}
                </motion.button>
              ))}
            </div>

            <AnimatePresence>
              {showResult && (
                <motion.div 
                  className="result-message"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {selectedAnswer === currentQ.correct ? 
                    '✅ Correct! +10 points' : '❌ Incorrect! Try next one.'}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        {currentQuestion === questions.length - 1 && showResult && (
          <motion.div 
            className="quiz-complete"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3>🎉 Quiz Complete! 🎉</h3>
            <motion.p 
              className="final-score"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              Final Score: {score}
            </motion.p>
            <motion.button 
              onClick={onExit} 
              className="exit-game-button large"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ← Back to Games
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default QuizGame;