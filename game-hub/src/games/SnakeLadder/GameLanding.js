import React from 'react';
import { motion } from 'framer-motion';
import './SnakesLadder.css';

const GameLanding = ({ onStartGame, onExit }) => {
  return (
    <motion.div 
      className="game-landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="landing-content">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          🐍 Snakes and Ladders 🪜
        </motion.h1>
        
        <motion.div 
          className="animated-board"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className="board-preview">
            <div className="snake-animation">🐍</div>
            <div className="ladder-animation">🪜</div>
            <div className="player-animation">👦</div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="game-description"
        >
          Climb ladders and avoid snakes! First to reach 100 wins!
        </motion.p>

        <div className="landing-buttons">
          <motion.button
            className="start-button"
            onClick={onStartGame}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2, duration: 0.5 }}
          >
            🎮 Enter Game
          </motion.button>
          
          <motion.button
            className="exit-button"
            onClick={onExit}
            whileHover={{ scale: 1.05 }}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.5 }}
          >
            ← Back to Games
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default GameLanding;