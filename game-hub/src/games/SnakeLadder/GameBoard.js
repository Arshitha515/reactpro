import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Dice from './Dice';
import './SnakesLadder.css';

const GameBoard = ({ playerPosition, setPlayerPosition, onExit }) => {
  const [diceValue, setDiceValue] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [gameMessage, setGameMessage] = useState('');

  const snakes = {
    16: 6, 47: 26, 49: 11, 56: 53, 62: 19, 64: 60, 87: 24, 93: 73, 95: 75, 98: 78
  };

  const ladders = {
    1: 38, 4: 14, 9: 31, 21: 42, 28: 84, 36: 44, 51: 67, 71: 91, 80: 100
  };

  const rollDice = () => {
    if (isRolling || playerPosition === 100) return;
    
    setIsRolling(true);
    setGameMessage('');
    
    let rolls = 0;
    const rollInterval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rolls++;
      
      if (rolls > 10) {
        clearInterval(rollInterval);
        setIsRolling(false);
        movePlayer();
      }
    }, 100);
  };

  const movePlayer = () => {
    const newPosition = playerPosition + diceValue;
    
    if (newPosition <= 100) {
      setPlayerPosition(newPosition);
      setGameMessage(`Moved to position ${newPosition}`);
      
      // Check for snakes or ladders
      setTimeout(() => {
        if (snakes[newPosition]) {
          setPlayerPosition(snakes[newPosition]);
          setGameMessage(`🐍 Snake! Moved down to ${snakes[newPosition]}`);
        } else if (ladders[newPosition]) {
          setPlayerPosition(ladders[newPosition]);
          setGameMessage(`🪜 Ladder! Climbed up to ${ladders[newPosition]}`);
        }
        
        if (newPosition === 100) {
          setGameMessage('🎉 You Win! 🎉');
        }
      }, 1000);
    } else {
      setGameMessage('Need exact number to win!');
    }
  };

  const renderBoard = () => {
    const board = [];
    // Create board in reverse order (100 at top, 1 at bottom)
    for (let row = 9; row >= 0; row--) {
      const cells = [];
      // Alternate direction for each row
      const isReverse = row % 2 === 0;
      
      for (let col = 0; col < 10; col++) {
        const actualCol = isReverse ? 9 - col : col;
        const position = row * 10 + actualCol + 1;
        
        const hasSnake = snakes[position];
        const hasLadder = ladders[position];
        const isPlayerHere = position === playerPosition;

        cells.push(
          <div key={position} className={`board-cell ${isPlayerHere ? 'player-here' : ''}`}>
            <span className="cell-number">{position}</span>
            {hasSnake && <span className="snake">🐍</span>}
            {hasLadder && <span className="ladder">🪜</span>}
            {isPlayerHere && <span className="player">👦</span>}
          </div>
        );
      }
      board.push(<div key={row} className="board-row">{cells}</div>);
    }
    return board;
  };

  return (
    <div className="game-board-container">
      <header className="game-header">
        <button onClick={onExit} className="exit-game-button">← Exit Game</button>
        <h2>Snakes and Ladders</h2>
        <div className="score">Position: {playerPosition}/100</div>
      </header>

      <div className="game-area">
        <div className="board-container">
          <div className="game-board">
            {renderBoard()}
          </div>
        </div>

        <div className="game-controls">
          <Dice value={diceValue} isRolling={isRolling} onRoll={rollDice} />
          
          <motion.button
            className="roll-button"
            onClick={rollDice}
            disabled={isRolling || playerPosition === 100}
            whileHover={{ scale: isRolling ? 1 : 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isRolling ? 'Rolling...' : playerPosition === 100 ? 'Game Over!' : 'Roll Dice'}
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

          {playerPosition === 100 && (
            <motion.div
              className="win-message"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              🎉 Congratulations! You Win! 🎉
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameBoard;