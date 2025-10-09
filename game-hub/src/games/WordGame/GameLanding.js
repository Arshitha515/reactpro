import React from 'react';
import { motion } from 'framer-motion';
import './WordGame.css';

const GameLanding = ({ onStartGame, onExit }) => {
  return (
    <motion.div 
      className="word-landing"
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
          🔤 Word Games 📚
        </motion.h1>
        
        <motion.div 
          className="word-demo"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className="word-icon">📝</div>
          <div className="puzzle-icon">🧩</div>
          <div className="search-icon">🔍</div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="game-description"
        >
          Challenge your vocabulary with word puzzles, anagrams, and word searches!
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
            🎯 Start Playing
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