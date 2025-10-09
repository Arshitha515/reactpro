import React from 'react';
import { motion } from 'framer-motion';
import './BrainTeaser.css';

const GameLanding = ({ onStartGame, onExit }) => {
  return (
    <motion.div 
      className="brain-landing"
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
          🧠 Brain Teaser Challenge
        </motion.h1>
        
        <motion.div 
          className="brain-demo"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <motion.div 
            className="demo-item puzzle"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="demo-icon">🧩</div>
            <div className="demo-label">Puzzles</div>
          </motion.div>
          
          <motion.div 
            className="demo-item math"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="demo-icon">➗</div>
            <div className="demo-label">Math</div>
          </motion.div>
          
          <motion.div 
            className="demo-item logic"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="demo-icon">⚡</div>
            <div className="demo-label">Logic</div>
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="game-description"
        >
          Challenge your mind with puzzles, math problems, and logic games that test your cognitive abilities!
        </motion.p>

        <div className="landing-buttons">
          <motion.button
            className="start-button"
            onClick={onStartGame}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2, duration: 0.5 }}
          >
            🎯 Start Challenge
          </motion.button>
          
          <motion.button
            className="exit-button"
            onClick={onExit}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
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