import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GameBoard = ({ onExit }) => {
  const [players, setPlayers] = useState([
    { 
      id: 1, 
      color: 'red', 
      name: 'Player 1',
      startPos: 1,
      homePath: [52, 53, 54, 55, 56, 57],
      pieces: [
        { id: 1, position: -1, isHome: true, isFinished: false },
        { id: 2, position: -1, isHome: true, isFinished: false },
        { id: 3, position: -1, isHome: true, isFinished: false },
        { id: 4, position: -1, isHome: true, isFinished: false }
      ]
    },
    { 
      id: 2, 
      color: 'green', 
      name: 'Player 2',
      startPos: 14,
      homePath: [58, 59, 60, 61, 62, 63],
      pieces: [
        { id: 1, position: -1, isHome: true, isFinished: false },
        { id: 2, position: -1, isHome: true, isFinished: false },
        { id: 3, position: -1, isHome: true, isFinished: false },
        { id: 4, position: -1, isHome: true, isFinished: false }
      ]
    },
    { 
      id: 3, 
      color: 'yellow', 
      name: 'Player 3',
      startPos: 27,
      homePath: [64, 65, 66, 67, 68, 69],
      pieces: [
        { id: 1, position: -1, isHome: true, isFinished: false },
        { id: 2, position: -1, isHome: true, isFinished: false },
        { id: 3, position: -1, isHome: true, isFinished: false },
        { id: 4, position: -1, isHome: true, isFinished: false }
      ]
    },
    { 
      id: 4, 
      color: 'blue', 
      name: 'Player 4',
      startPos: 40,
      homePath: [70, 71, 72, 73, 74, 75],
      pieces: [
        { id: 1, position: -1, isHome: true, isFinished: false },
        { id: 2, position: -1, isHome: true, isFinished: false },
        { id: 3, position: -1, isHome: true, isFinished: false },
        { id: 4, position: -1, isHome: true, isFinished: false }
      ]
    }
  ]);

  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [gameMessage, setGameMessage] = useState("Player 1's turn - Roll the dice!");
  const [canMovePieces, setCanMovePieces] = useState(false);
  const [consecutiveSixes, setConsecutiveSixes] = useState(0);
  const [winner, setWinner] = useState(null);

  // Fixed board positions - Perfect alignment
  const getBoardPosition = (position) => {
    if (position === -1) return null;
    
    const positions = {
      // Main track - Fixed positions
      0: { x: 7, y: 7 },   1: { x: 13, y: 7 },  2: { x: 19, y: 7 },  3: { x: 25, y: 7 },  4: { x: 31, y: 7 },  5: { x: 37, y: 7 },
      6: { x: 43, y: 7 },  7: { x: 49, y: 7 },  8: { x: 55, y: 7 },  9: { x: 61, y: 7 },  10: { x: 67, y: 7 }, 11: { x: 73, y: 7 },
      12: { x: 79, y: 7 }, 13: { x: 85, y: 7 },
      14: { x: 85, y: 13 }, 15: { x: 85, y: 19 }, 16: { x: 85, y: 25 }, 17: { x: 85, y: 31 }, 18: { x: 85, y: 37 },
      19: { x: 85, y: 43 }, 20: { x: 85, y: 49 }, 21: { x: 85, y: 55 }, 22: { x: 85, y: 61 }, 23: { x: 85, y: 67 },
      24: { x: 85, y: 73 }, 25: { x: 85, y: 79 }, 26: { x: 85, y: 85 },
      27: { x: 79, y: 85 }, 28: { x: 73, y: 85 }, 29: { x: 67, y: 85 }, 30: { x: 61, y: 85 }, 31: { x: 55, y: 85 },
      32: { x: 49, y: 85 }, 33: { x: 43, y: 85 }, 34: { x: 37, y: 85 }, 35: { x: 31, y: 85 }, 36: { x: 25, y: 85 },
      37: { x: 19, y: 85 }, 38: { x: 13, y: 85 }, 39: { x: 7, y: 85 },
      40: { x: 7, y: 79 }, 41: { x: 7, y: 73 }, 42: { x: 7, y: 67 }, 43: { x: 7, y: 61 }, 44: { x: 7, y: 55 },
      45: { x: 7, y: 49 }, 46: { x: 7, y: 43 }, 47: { x: 7, y: 37 }, 48: { x: 7, y: 31 }, 49: { x: 7, y: 25 },
      50: { x: 7, y: 19 }, 51: { x: 7, y: 13 },
      
      // Home paths
      52: { x: 19, y: 19 }, 53: { x: 25, y: 19 }, 54: { x: 31, y: 19 }, 55: { x: 37, y: 19 }, 56: { x: 43, y: 19 }, 57: { x: 49, y: 19 },
      58: { x: 73, y: 19 }, 59: { x: 73, y: 25 }, 60: { x: 73, y: 31 }, 61: { x: 73, y: 37 }, 62: { x: 73, y: 43 }, 63: { x: 73, y: 49 },
      64: { x: 73, y: 73 }, 65: { x: 67, y: 73 }, 66: { x: 61, y: 73 }, 67: { x: 55, y: 73 }, 68: { x: 49, y: 73 }, 69: { x: 43, y: 73 },
      70: { x: 19, y: 73 }, 71: { x: 19, y: 67 }, 72: { x: 19, y: 61 }, 73: { x: 19, y: 55 }, 74: { x: 19, y: 49 }, 75: { x: 19, y: 43 }
    };
    
    return positions[position];
  };

  // Player home positions - COMPLETELY SEPARATE from board
  const getPlayerHomePosition = (playerIndex, pieceIndex) => {
    const homePositions = {
      0: [ // Player 1 (Red) - LEFT SIDE
        { x: -12, y: 20 }, { x: -12, y: 35 }, { x: -12, y: 50 }, { x: -12, y: 65 }
      ],
      1: [ // Player 2 (Green) - TOP SIDE
        { x: 20, y: -12 }, { x: 35, y: -12 }, { x: 50, y: -12 }, { x: 65, y: -12 }
      ],
      2: [ // Player 3 (Yellow) - RIGHT SIDE
        { x: 112, y: 20 }, { x: 112, y: 35 }, { x: 112, y: 50 }, { x: 112, y: 65 }
      ],
      3: [ // Player 4 (Blue) - BOTTOM SIDE
        { x: 20, y: 112 }, { x: 35, y: 112 }, { x: 50, y: 112 }, { x: 65, y: 112 }
      ]
    };
    
    return homePositions[playerIndex][pieceIndex];
  };

  const safePositions = [1, 9, 14, 22, 27, 35, 40, 48];
  const starPositions = [5, 12, 18, 25, 31, 38, 45, 51];

  const checkWinner = (playerIndex) => {
    const player = players[playerIndex];
    const allFinished = player.pieces.every(piece => piece.isFinished);
    if (allFinished) {
      setWinner(playerIndex);
      setGameMessage(`🎉 ${player.name} Wins the Game! 🎉`);
    }
  };

  const getMovablePieces = (playerIndex, diceRoll) => {
    const player = players[playerIndex];
    const movablePieces = [];

    player.pieces.forEach((piece, pieceIndex) => {
      if (piece.isFinished) return;

      if (piece.isHome && piece.position === -1) {
        if (diceRoll === 6) {
          movablePieces.push(pieceIndex);
        }
      } else if (!piece.isHome && piece.position >= 0 && piece.position < 52) {
        let newPosition = piece.position + diceRoll;
        
        if (piece.position < player.startPos && newPosition >= player.startPos) {
          const stepsIntoHome = newPosition - player.startPos;
          if (stepsIntoHome <= 5) {
            movablePieces.push(pieceIndex);
          }
        } else if (newPosition < 52) {
          movablePieces.push(pieceIndex);
        }
      } else if (piece.position >= 52) {
        const homeIndex = player.homePath.indexOf(piece.position);
        if (homeIndex + diceRoll < player.homePath.length) {
          movablePieces.push(pieceIndex);
        }
      }
    });

    return movablePieces;
  };

  const movePiece = (playerIndex, pieceIndex) => {
    if (winner !== null || !canMovePieces || playerIndex !== currentPlayer) return;

    const updatedPlayers = [...players];
    const player = updatedPlayers[playerIndex];
    const piece = player.pieces[pieceIndex];
    let captured = false;
    let extraTurn = false;

    if (piece.isHome && piece.position === -1 && diceValue === 6) {
      piece.isHome = false;
      piece.position = player.startPos;
      setGameMessage(`${player.name} started a piece! Roll again.`);
      extraTurn = true;
    } else if (!piece.isHome && piece.position >= 0) {
      let newPosition = piece.position + diceValue;
      
      if (piece.position < player.startPos && newPosition >= player.startPos) {
        const stepsIntoHome = newPosition - player.startPos;
        if (stepsIntoHome < player.homePath.length) {
          piece.position = player.homePath[stepsIntoHome];
          if (stepsIntoHome === player.homePath.length - 1) {
            piece.isFinished = true;
            setGameMessage(`🎉 ${player.name} got piece home!`);
            checkWinner(playerIndex);
          }
        }
      } else if (newPosition < 52) {
        piece.position = newPosition % 52;
        
        // Check for captures
        updatedPlayers.forEach((otherPlayer, otherIndex) => {
          if (otherIndex !== playerIndex) {
            otherPlayer.pieces.forEach(otherPiece => {
              if (!otherPiece.isHome && otherPiece.position === piece.position && 
                  !safePositions.includes(piece.position)) {
                otherPiece.position = -1;
                otherPiece.isHome = true;
                captured = true;
                setGameMessage(`🎯 ${player.name} captured ${otherPlayer.name}'s piece!`);
              }
            });
          }
        });

        if (diceValue === 6 && !piece.isFinished) {
          extraTurn = true;
        }
      }
    } else if (piece.position >= 52) {
      const currentHomeIndex = player.homePath.indexOf(piece.position);
      if (currentHomeIndex + diceValue < player.homePath.length) {
        piece.position = player.homePath[currentHomeIndex + diceValue];
        if (currentHomeIndex + diceValue === player.homePath.length - 1) {
          piece.isFinished = true;
          setGameMessage(`🎉 ${player.name} got piece home!`);
          checkWinner(playerIndex);
        }
      }
    }

    setPlayers(updatedPlayers);
    
    if (extraTurn && diceValue === 6) {
      if (consecutiveSixes < 2) {
        setConsecutiveSixes(prev => prev + 1);
        setCanMovePieces(false);
        setGameMessage("🎲 Roll again! You got a 6!");
      } else {
        setGameMessage("❌ Three sixes! Lose your turn.");
        setTimeout(nextTurn, 1500);
      }
    } else {
      nextTurn();
    }
  };

  const nextTurn = () => {
    if (winner !== null) return;
    
    const nextPlayer = (currentPlayer + 1) % players.length;
    setCurrentPlayer(nextPlayer);
    setGameMessage(`${players[nextPlayer].name}'s turn - Roll the dice!`);
    setCanMovePieces(false);
    setConsecutiveSixes(0);
  };

  const rollDice = () => {
    if (isRolling || canMovePieces || winner !== null) return;
    
    setIsRolling(true);
    setGameMessage("🎲 Rolling dice...");
    
    let rolls = 0;
    const rollInterval = setInterval(() => {
      const randomValue = Math.floor(Math.random() * 6) + 1;
      setDiceValue(randomValue);
      rolls++;
      
      if (rolls > 12) {
        clearInterval(rollInterval);
        const finalValue = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalValue);
        setIsRolling(false);
        
        const movablePieces = getMovablePieces(currentPlayer, finalValue);
        
        if (movablePieces.length === 0) {
          setGameMessage(`No moves with ${finalValue}. Next player.`);
          setTimeout(nextTurn, 2000);
        } else {
          setGameMessage(`🎲 Rolled ${finalValue}! Choose a piece.`);
          setCanMovePieces(true);
        }
      }
    }, 80);
  };

  const diceFaces = {
    1: '⚀', 2: '⚁', 3: '⚂', 4: '⚃', 5: '⚄', 6: '⚅'
  };

  const getPlayerColor = (color) => {
    const colors = {
      red: '#FF6B6B', 
      green: '#4ECDC4', 
      yellow: '#FFD93D', 
      blue: '#6C5CE7'
    };
    return colors[color];
  };

  const resetGame = () => {
    setPlayers(players.map(player => ({
      ...player,
      pieces: player.pieces.map(piece => ({
        ...piece,
        position: -1,
        isHome: true,
        isFinished: false
      }))
    })));
    setCurrentPlayer(0);
    setDiceValue(1);
    setGameMessage("Player 1's turn - Roll the dice!");
    setWinner(null);
  };

  // Track piece positions to prevent duplicates
  const getPositionOccupancy = () => {
    const occupancy = {};
    players.forEach(player => {
      player.pieces.forEach(piece => {
        if (piece.position !== -1 && !piece.isFinished) {
          if (!occupancy[piece.position]) {
            occupancy[piece.position] = [];
          }
          occupancy[piece.position].push({ player, piece });
        }
      });
    });
    return occupancy;
  };

  const renderBoardCells = () => {
    const cells = [];
    
    // Main track cells
    for (let i = 0; i < 52; i++) {
      const pos = getBoardPosition(i);
      if (pos) {
        cells.push(
          <div
            key={`cell-${i}`}
            className={`board-cell ${
              safePositions.includes(i) ? 'safe' : ''
            } ${
              starPositions.includes(i) ? 'star' : ''
            }`}
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`
            }}
          >
            {starPositions.includes(i) && '⭐'}
          </div>
        );
      }
    }
    
    // Home path cells
    for (let i = 52; i <= 75; i++) {
      const pos = getBoardPosition(i);
      if (pos) {
        cells.push(
          <div
            key={`home-${i}`}
            className="board-cell home-path"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`
            }}
          />
        );
      }
    }
    
    return cells;
  };

  const renderPieces = () => {
    const pieces = [];
    const occupancy = getPositionOccupancy();
    
    // Render pieces on board
    Object.keys(occupancy).forEach(position => {
      const piecesOnCell = occupancy[position];
      const pos = getBoardPosition(parseInt(position));
      
      if (piecesOnCell.length === 1) {
        // Single piece - center position
        const { player, piece } = piecesOnCell[0];
        const pieceIndex = player.pieces.indexOf(piece);
        const isMovable = canMovePieces && 
          getMovablePieces(currentPlayer, diceValue).includes(pieceIndex) && 
          players.indexOf(player) === currentPlayer;
        
        pieces.push(
          <motion.div
            key={`piece-${players.indexOf(player)}-${pieceIndex}`}
            className={`piece ${isMovable ? 'movable' : ''}`}
            style={{ 
              background: getPlayerColor(player.color),
              left: `${pos.x}%`,
              top: `${pos.y}%`
            }}
            onClick={() => isMovable && movePiece(players.indexOf(player), pieceIndex)}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            {pieceIndex + 1}
          </motion.div>
        );
      } else {
        // Multiple pieces - arrange around cell
        piecesOnCell.forEach(({ player, piece }, index) => {
          const pieceIndex = player.pieces.indexOf(piece);
          const isMovable = canMovePieces && 
            getMovablePieces(currentPlayer, diceValue).includes(pieceIndex) && 
            players.indexOf(player) === currentPlayer;
          
          // Calculate circular positions
          const angle = (index * (2 * Math.PI)) / piecesOnCell.length;
          const radius = 6;
          const offsetX = Math.cos(angle) * radius;
          const offsetY = Math.sin(angle) * radius;
          
          pieces.push(
            <motion.div
              key={`piece-${players.indexOf(player)}-${pieceIndex}`}
              className={`piece ${isMovable ? 'movable' : ''}`}
              style={{ 
                background: getPlayerColor(player.color),
                left: `${pos.x + offsetX}%`,
                top: `${pos.y + offsetY}%`
              }}
              onClick={() => isMovable && movePiece(players.indexOf(player), pieceIndex)}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              {pieceIndex + 1}
            </motion.div>
          );
        });
      }
    });
    
    return pieces;
  };

  // Render player home pieces - COMPLETELY SEPARATE
  const renderPlayerHomePieces = () => {
    const homePieces = [];
    
    players.forEach((player, playerIndex) => {
      player.pieces.forEach((piece, pieceIndex) => {
        if (piece.isHome && piece.position === -1 && !piece.isFinished) {
          const homePos = getPlayerHomePosition(playerIndex, pieceIndex);
          const isMovable = canMovePieces && 
            getMovablePieces(currentPlayer, diceValue).includes(pieceIndex) && 
            playerIndex === currentPlayer;
          
          homePieces.push(
            <motion.div
              key={`home-piece-${playerIndex}-${pieceIndex}`}
              className={`piece home-piece ${isMovable ? 'movable' : ''}`}
              style={{ 
                background: getPlayerColor(player.color),
                left: `${homePos.x}%`,
                top: `${homePos.y}%`
              }}
              onClick={() => isMovable && movePiece(playerIndex, pieceIndex)}
              whileHover={isMovable ? { scale: 1.2 } : {}}
              animate={
                isMovable ? { 
                  scale: [1, 1.1, 1],
                  boxShadow: [
                    '0 0 0px rgba(255, 215, 0, 0)',
                    '0 0 15px rgba(255, 215, 0, 0.8)',
                    '0 0 0px rgba(255, 215, 0, 0)'
                  ]
                } : {}
              }
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {pieceIndex + 1}
            </motion.div>
          );
        }
      });
    });
    
    return homePieces;
  };

  return (
    <div className="ludo-gameplay">
      {/* Header */}
      <div className="game-header">
        <h2>🎲 Ludo King</h2>
        <div className="header-buttons">
          <button className="reset-button" onClick={resetGame}>
            🔄 New Game
          </button>
          <button className="exit-game-button" onClick={onExit}>
            ← Exit Game
          </button>
        </div>
      </div>

      {winner !== null && (
        <div className="winner-message">
          <h3>🎉 {players[winner].name} Wins! 🎉</h3>
          <button onClick={resetGame}>Play Again</button>
        </div>
      )}

      <div className="game-area">
        {/* Board Section - Positioned lower */}
        <div className="board-section">
          <div className="ludo-board-container">
            <div className="ludo-board">
              {renderBoardCells()}
              {renderPieces()}
              
              {/* Player home pieces - COMPLETELY SEPARATE */}
              {renderPlayerHomePieces()}
              
              <div className="board-center">
                <motion.div 
                  className="center-star"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  ⭐
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Controls */}
        <div className="game-controls">
          <div className="dice-section">
            <motion.div
              className="ludo-dice"
              animate={isRolling ? { 
                rotate: [0, 180, 360],
                scale: [1, 1.3, 1]
              } : {}}
              transition={{ duration: 0.3 }}
            >
              {diceFaces[diceValue]}
            </motion.div>
            <motion.button
              className="roll-button"
              onClick={rollDice}
              disabled={isRolling || canMovePieces || winner !== null}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isRolling ? 'Rolling...' : 'Roll Dice'}
            </motion.button>
          </div>

          <AnimatePresence>
            <motion.div
              className="game-message"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={gameMessage}
            >
              {gameMessage}
            </motion.div>
          </AnimatePresence>

          <div className="players-info">
            {players.map((player, index) => (
              <motion.div
                key={player.id}
                className={`player-info ${index === currentPlayer ? 'active-turn' : ''}`}
                style={{ borderLeftColor: getPlayerColor(player.color) }}
              >
                <div className="player-name">
                  <div 
                    className="player-color-indicator"
                    style={{ background: getPlayerColor(player.color) }}
                  ></div>
                  {player.name}
                  {index === currentPlayer && ' 🎯'}
                </div>
                <div className="player-stats">
                  <span>Home: {player.pieces.filter(p => p.isHome && p.position === -1).length}/4</span>
                  <span>Finished: {player.pieces.filter(p => p.isFinished).length}/4</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="game-rules">
            <h4>🎯 Ludo King Rules</h4>
            <p>• Roll 6 to start pieces</p>
            <p>• Complete full path to win</p>
            <p>• Capture opponents on same spot</p>
            <p>• Safe spots protect from capture</p>
            <p>• All 4 pieces home to win!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameBoard;