import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './BubbleShooter.css';

const GamePlay = ({ score, onScoreUpdate, onExit }) => {
  const [currentBubble, setCurrentBubble] = useState('🔴');
  const [gameMessage, setGameMessage] = useState('');
  const [bubbles, setBubbles] = useState([]);

  const bubbleTypes = ['🔴', '🟢', '🔵', '🟡', '🟣'];

  // Initialize bubbles
  React.useEffect(() => {
    const initialBubbles = [];
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 8; col++) {
        initialBubbles.push({
          id: `${row}-${col}`,
          type: bubbleTypes[Math.floor(Math.random() * bubbleTypes.length)],
          row,
          col,
          popped: false
        });
      }
    }
    setBubbles(initialBubbles);
    setCurrentBubble(bubbleTypes[Math.floor(Math.random() * bubbleTypes.length)]);
  }, []);

  const shootBubble = () => {
    const poppedCount = Math.floor(Math.random() * 3) + 2; // 2-4 bubbles
    const points = poppedCount * 10;
    
    onScoreUpdate(points);
    setCurrentBubble(bubbleTypes[Math.floor(Math.random() * bubbleTypes.length)]);
    
    // Pop some random bubbles for visual effect
    setBubbles(prev => {
      const newBubbles = [...prev];
      let popped = 0;
      
      for (let i = 0; i < newBubbles.length && popped < poppedCount; i++) {
        if (!newBubbles[i].popped && Math.random() > 0.7) {
          newBubbles[i].popped = true;
          popped++;
        }
      }
      
      return newBubbles;
    });
    
    setGameMessage(`Popped ${poppedCount} bubbles! +${points} points`);
    
    setTimeout(() => {
      setGameMessage('');
    }, 2000);
  };

  return (
    <div className="bubble-gameplay">
      <header className="game-header">
        <button onClick={onExit} className="exit-game-button">← Exit Game</button>
        <h2>Bubble Shooter</h2>
        <div className="score">Score: {score}</div>
      </header>

      <div className="game-area">
        <div className="bubble-grid-container">
          <div className="bubble-grid">
            {bubbles.map(bubble => (
              <motion.div
                key={bubble.id}
                className={`bubble-cell ${bubble.popped ? 'popped' : ''}`}
                initial={{ scale: 0 }}
                animate={{ scale: bubble.popped ? 0 : 1 }}
                transition={{ duration: 0.3 }}
              >
                {!bubble.popped && bubble.type}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="shooter-controls">
          <div className="shooter-info">
            <div className="current-bubble-display">
              Next Bubble: <span className="bubble-preview">{currentBubble}</span>
            </div>
            
            <motion.button
              className="shoot-button"
              onClick={shootBubble}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              🎯 SHOOT BUBBLE!
            </motion.button>

            {gameMessage && (
              <motion.div
                className="game-message"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                {gameMessage}
              </motion.div>
            )}
          </div>

          <div className="game-instructions">
            <h4>How to Play:</h4>
            <p>• Click SHOOT to pop bubbles</p>
            <p>• Match 3+ same colored bubbles</p>
            <p>• Clear the board to win!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GamePlay;