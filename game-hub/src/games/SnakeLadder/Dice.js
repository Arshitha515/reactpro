import React from 'react';
import { motion } from 'framer-motion';
import './SnakesLadder.css';

const Dice = ({ value, isRolling, onRoll }) => {
  const diceFaces = {
    1: '⚀',
    2: '⚁',
    3: '⚂',
    4: '⚃',
    5: '⚄',
    6: '⚅'
  };

  return (
    <motion.div 
      className="dice"
      onClick={onRoll}
      animate={{ 
        rotate: isRolling ? 360 : 0,
        scale: isRolling ? 1.2 : 1
      }}
      transition={{ 
        duration: isRolling ? 0.2 : 0.3,
        repeat: isRolling ? Infinity : 0
      }}
      whileHover={{ scale: isRolling ? 1.2 : 1.1 }}
    >
      <span className="dice-face">
        {diceFaces[value] || '🎲'}
      </span>
    </motion.div>
  );
};

export default Dice;