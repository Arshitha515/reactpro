import React from 'react';
import { motion } from 'framer-motion';

const GameLanding = ({ onStartGame, onExit }) => {
  // Floating animation for corners
  const floatingAnimation = {
    animate: (index) => ({
      y: [0, -10, 0],
      scale: [1, 1.05, 1],
      transition: {
        duration: 3,
        repeat: Infinity,
        delay: index * 0.5,
        ease: "easeInOut"
      }
    })
  };

  return (
    <motion.div 
      className="ludo-landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Subtle floating background elements */}
      <div className="floating-background">
        {[1, 2, 3, 4].map(i => (
          <motion.div
            key={i}
            className="floating-dot"
            initial={{ y: '100vh', opacity: 0 }}
            animate={{ 
              y: '-100vh',
              opacity: [0, 0.3, 0],
              x: Math.sin(i) * 100
            }}
            transition={{
              duration: 15 + i * 5,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear"
            }}
            style={{
              left: `${20 + i * 15}%`,
              background: `rgba(255,255,255,${0.1 + i * 0.05})`
            }}
          />
        ))}
      </div>

      <motion.div 
        className="landing-content"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 0.8,
          type: "spring",
          stiffness: 100
        }}
      >
        {/* Title Section */}
        <motion.div
          className="title-section"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            delay: 0.3, 
            duration: 0.8,
            type: "spring"
          }}
        >
          <motion.h1
            className="game-title"
            animate={{ 
              backgroundPosition: ['0%', '100%', '0%'] 
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <motion.span
              animate={{ 
                rotate: [0, -5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity 
              }}
            >
              🎲
            </motion.span>
            Ludo King
            <motion.span
              animate={{ 
                rotate: [0, 5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                delay: 1
              }}
            >
              🏰
            </motion.span>
          </motion.h1>
        </motion.div>

        {/* Ludo Board Preview */}
        <motion.div 
          className="board-section"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            delay: 0.6, 
            duration: 0.8,
            type: "spring"
          }}
        >
          <div className="ludo-board-preview">
            {['red', 'green', 'yellow', 'blue'].map((color, index) => (
              <motion.div
                key={color}
                className={`board-corner ${color}`}
                custom={index}
                animate={floatingAnimation.animate(index)}
              >
                {color === 'red' && '🔴'}
                {color === 'green' && '🟢'}
                {color === 'yellow' && '🟡'}
                {color === 'blue' && '🔵'}
              </motion.div>
            ))}
            
            <motion.div 
              className="board-center"
              animate={{ 
                rotate: 360,
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: "linear"
              }}
            >
              ⭐
            </motion.div>
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          className="game-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 0.9, 
            duration: 0.6 
          }}
        >
          Match colors and pop bubbles! Clear the board to win!
        </motion.p>

        {/* Buttons */}
        <motion.div 
          className="buttons-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 1.1, 
            duration: 0.6 
          }}
        >
          <motion.button
            className="start-button"
            onClick={onStartGame}
            whileHover={{ 
              scale: 1.05,
              y: -2
            }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                "0 5px 15px rgba(255, 107, 107, 0.4)",
                "0 8px 25px rgba(255, 107, 107, 0.6)",
                "0 5px 15px rgba(255, 107, 107, 0.4)"
              ]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity 
            }}
          >
            <motion.span
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎮
            </motion.span>
            Start Game
          </motion.button>
          
          <motion.button
            className="exit-button"
            onClick={onExit}
            whileHover={{ 
              scale: 1.02,
              y: -1
            }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.span
              animate={{ x: [-2, 0, -2] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ←
            </motion.span>
            Back to Games
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default GameLanding;