import React from 'react';
import { motion } from 'framer-motion';

const GameLanding = ({ onStartGame, onExit }) => {
  return (
    <motion.div 
      className="ludo-landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="landing-content">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          🎲 Ludo King 🏰
        </motion.h1>
        
        <motion.div 
          className="ludo-demo"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="ludo-board-preview">
            <motion.div 
              className="ludo-corner red"
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0 }}
            >
              🔴
            </motion.div>
            <motion.div 
              className="ludo-corner green"
              animate={{ rotate: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            >
              🟢
            </motion.div>
            <motion.div 
              className="ludo-corner yellow"
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            >
              🟡
            </motion.div>
            <motion.div 
              className="ludo-corner blue"
              animate={{ rotate: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
            >
              🔵
            </motion.div>
            <motion.div 
              className="ludo-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              ⭐
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="game-description"
        >
          Roll the dice and race your pieces to the center! 
          Be the first to get all your pieces home to win!
        </motion.p>

        <div className="landing-buttons">
          <motion.button
            className="start-button"
            onClick={onStartGame}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            🎮 Start Game
          </motion.button>
          
          <motion.button
            className="exit-button"
            onClick={onExit}
            whileHover={{ scale: 1.05 }}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.5 }}
          >
            ← Back to Games
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default GameLanding;