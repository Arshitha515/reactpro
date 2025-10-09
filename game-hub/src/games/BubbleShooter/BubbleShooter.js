import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import './BubbleShooter.css';

const GameLanding = ({ onStartGame, onExit }) => {
  return (
    <motion.div 
      className="bubble-landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="landing-content">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
        >
          🎯 Bubble Shooter 🌈
        </motion.h1>
        
        <motion.div className="game-instructions">
          <h3>How to Play:</h3>
          <ul>
            <li>Aim with your mouse and click to shoot</li>
            <li>Match 3 or more bubbles of the same color</li>
            <li>Clear all bubbles to win!</li>
            <li>Don't let bubbles reach the bottom!</li>
          </ul>
        </motion.div>

        <div className="landing-buttons">
          <motion.button
            className="start-button"
            onClick={onStartGame}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            🎮 Start Game
          </motion.button>
          
          <motion.button
            className="exit-button"
            onClick={onExit}
            whileHover={{ scale: 1.05 }}
          >
            ← Back to Games
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// Main Game Component
const BubbleShooterGame = ({ onExit }) => {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [currentBubble, setCurrentBubble] = useState(null);
  const [nextBubble, setNextBubble] = useState(null);
  const [angle, setAngle] = useState(90);
  const [shooting, setShooting] = useState(false);
  
  const BUBBLE_RADIUS = 20;
  const ROWS = 12;
  const COLS = 10;
  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];
  
  const [bubbles, setBubbles] = useState([]);
  const [shootingBubble, setShootingBubble] = useState(null);

  // Initialize game
  const initGame = useCallback(() => {
    const initialBubbles = [];
    for (let row = 0; row < 6; row++) { // Start with fewer rows
      for (let col = 0; col < COLS; col++) {
        if (Math.random() > 0.2) { // 80% chance to have a bubble
          initialBubbles.push({
            x: col * (BUBBLE_RADIUS * 2) + BUBBLE_RADIUS + (row % 2 ? BUBBLE_RADIUS : 0),
            y: row * (BUBBLE_RADIUS * 2) + BUBBLE_RADIUS + 50,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            row,
            col,
            id: `${row}-${col}`
          });
        }
      }
    }
    setBubbles(initialBubbles);
    setCurrentBubble({
      x: 400,
      y: 550,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      id: 'current'
    });
    setNextBubble({
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      id: 'next'
    });
    setScore(0);
    setGameOver(false);
    setGameWon(false);
    setShooting(false);
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  // Find all connected bubbles of the same color - FIXED VERSION
  const findConnectedBubbles = useCallback((startBubble, allBubbles) => {
    const visited = new Set();
    const connected = [];
    const color = startBubble.color;

    const dfs = (bubble) => {
      if (visited.has(bubble.id)) return;
      visited.add(bubble.id);
      connected.push(bubble);

      // Find all adjacent bubbles with same color using grid positions
      allBubbles.forEach(otherBubble => {
        if (otherBubble.color === color && !visited.has(otherBubble.id)) {
          // Check if bubbles are adjacent in the grid
          const rowDiff = Math.abs(bubble.row - otherBubble.row);
          const colDiff = Math.abs(bubble.col - otherBubble.col);
          
          // For hexagonal grid, adjacent bubbles are:
          // - Same row, adjacent columns (colDiff = 1)
          // - Adjacent rows, same column or adjacent columns depending on row offset
          if (rowDiff === 0 && colDiff === 1) {
            // Same row, adjacent columns
            dfs(otherBubble);
          } else if (rowDiff === 1) {
            // Adjacent rows
            if (bubble.row % 2 === 0) {
              // Even row: can connect to col or col-1 in next row
              if (colDiff === 0 || (bubble.col === otherBubble.col + 1)) {
                dfs(otherBubble);
              }
            } else {
              // Odd row: can connect to col or col+1 in next row
              if (colDiff === 0 || (bubble.col === otherBubble.col - 1)) {
                dfs(otherBubble);
              }
            }
          }
        }
      });
    };

    dfs(startBubble);
    return connected;
  }, []);

  // Check for floating bubbles (bubbles not connected to top)
  const findFloatingBubbles = useCallback((allBubbles) => {
    const connectedToTop = new Set();
    const topRowBubbles = allBubbles.filter(bubble => bubble.y <= 50 + BUBBLE_RADIUS * 2);

    // Start DFS from all top row bubbles
    const dfs = (bubble) => {
      if (connectedToTop.has(bubble.id)) return;
      connectedToTop.add(bubble.id);

      allBubbles.forEach(otherBubble => {
        if (!connectedToTop.has(otherBubble.id)) {
          const dx = bubble.x - otherBubble.x;
          const dy = bubble.y - otherBubble.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < BUBBLE_RADIUS * 2.1) {
            dfs(otherBubble);
          }
        }
      });
    };

    topRowBubbles.forEach(bubble => dfs(bubble));

    // Floating bubbles are those not connected to top
    return allBubbles.filter(bubble => !connectedToTop.has(bubble.id));
  }, []);

  // Check for matches and clear bubbles
  const checkMatches = useCallback((newBubble, allBubbles) => {
    // Find all connected bubbles of the same color
    const connectedBubbles = findConnectedBubbles(newBubble, allBubbles);
    
    let newBubbles = [...allBubbles];
    let scoreToAdd = 0;

    // If 3 or more connected bubbles, remove them
    if (connectedBubbles.length >= 3) {
      newBubbles = newBubbles.filter(bubble => 
        !connectedBubbles.some(connected => connected.id === bubble.id)
      );
      scoreToAdd += connectedBubbles.length * 10;
      
      // After removing matched bubbles, check for floating bubbles
      const floatingBubbles = findFloatingBubbles(newBubbles);
      if (floatingBubbles.length > 0) {
        newBubbles = newBubbles.filter(bubble => 
          !floatingBubbles.some(floating => floating.id === bubble.id)
        );
        scoreToAdd += floatingBubbles.length * 15; // Bonus for floating bubbles
      }
    }

    return { newBubbles, scoreToAdd };
  }, [findConnectedBubbles, findFloatingBubbles]);

  // Game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw background grid for reference
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += BUBBLE_RADIUS * 2) {
        for (let y = 0; y < canvas.height; y += BUBBLE_RADIUS * 2) {
          ctx.strokeRect(x, y, BUBBLE_RADIUS * 2, BUBBLE_RADIUS * 2);
        }
      }
      
      // Draw bubbles with glow effect
      bubbles.forEach(bubble => {
        // Glow effect
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, BUBBLE_RADIUS + 2, 0, Math.PI * 2);
        ctx.fillStyle = bubble.color + '40';
        ctx.fill();
        
        // Main bubble
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, BUBBLE_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = bubble.color;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Highlight effect
        ctx.beginPath();
        ctx.arc(bubble.x - BUBBLE_RADIUS * 0.3, bubble.y - BUBBLE_RADIUS * 0.3, BUBBLE_RADIUS * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.fill();
      });

      // Draw shooting bubble
      if (currentBubble) {
        ctx.beginPath();
        ctx.arc(currentBubble.x, currentBubble.y, BUBBLE_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = currentBubble.color;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw next bubble preview
      if (nextBubble) {
        ctx.beginPath();
        ctx.arc(700, 550, BUBBLE_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = nextBubble.color;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw aim line
      if (!shooting && currentBubble) {
        ctx.beginPath();
        ctx.moveTo(currentBubble.x, currentBubble.y);
        const lineLength = 200;
        const angleRad = (angle * Math.PI) / 180;
        ctx.lineTo(
          currentBubble.x - lineLength * Math.cos(angleRad),
          currentBubble.y - lineLength * Math.sin(angleRad)
        );
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw shooting bubble
      if (shootingBubble) {
        ctx.beginPath();
        ctx.arc(shootingBubble.x, shootingBubble.y, BUBBLE_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = shootingBubble.color;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    };

    const gameLoop = setInterval(draw, 1000 / 60);
    return () => clearInterval(gameLoop);
  }, [bubbles, currentBubble, nextBubble, angle, shooting, shootingBubble]);

  // Handle mouse move for aiming
  const handleMouseMove = (e) => {
    if (shooting || gameOver || gameWon) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const dx = currentBubble.x - mouseX;
    const dy = currentBubble.y - mouseY;
    const newAngle = Math.atan2(dy, dx) * (180 / Math.PI);
    
    setAngle(Math.max(10, Math.min(170, newAngle)));
  };

  // Find the closest grid position for the bubble
  const findGridPosition = useCallback((x, y) => {
    const row = Math.round((y - 50) / (BUBBLE_RADIUS * 2));
    const offset = row % 2 ? BUBBLE_RADIUS : 0;
    const col = Math.round((x - offset - BUBBLE_RADIUS) / (BUBBLE_RADIUS * 2));
    
    const gridX = col * (BUBBLE_RADIUS * 2) + BUBBLE_RADIUS + offset;
    const gridY = row * (BUBBLE_RADIUS * 2) + BUBBLE_RADIUS + 50;
    
    return { x: gridX, y: gridY, row, col };
  }, []);

  // Shoot bubble
  const shootBubble = () => {
    if (shooting || gameOver || gameWon || !currentBubble) return;
    
    setShooting(true);
    const angleRad = (angle * Math.PI) / 180;
    const speed = 8;
    
    const newShootingBubble = {
      x: currentBubble.x,
      y: currentBubble.y,
      color: currentBubble.color,
      dx: -Math.cos(angleRad) * speed,
      dy: -Math.sin(angleRad) * speed,
      id: `shooting-${Date.now()}`
    };

    const animate = () => {
      newShootingBubble.x += newShootingBubble.dx;
      newShootingBubble.y += newShootingBubble.dy;

      // Wall collision
      if (newShootingBubble.x - BUBBLE_RADIUS <= 0 || newShootingBubble.x + BUBBLE_RADIUS >= 800) {
        newShootingBubble.dx *= -1;
      }

      // Check collisions with existing bubbles
      let collided = false;
      let closestBubble = null;
      let minDistance = Infinity;

      bubbles.forEach(bubble => {
        const dx = newShootingBubble.x - bubble.x;
        const dy = newShootingBubble.y - bubble.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < BUBBLE_RADIUS * 2) {
          if (distance < minDistance) {
            minDistance = distance;
            closestBubble = bubble;
          }
        }
      });

      // Top collision
      if (newShootingBubble.y - BUBBLE_RADIUS <= 0) {
        collided = true;
      }

      if (closestBubble) {
        collided = true;
      }

      if (collided) {
        // Add bubble to grid
        let finalPosition;
        
        if (closestBubble) {
          finalPosition = findGridPosition(newShootingBubble.x, newShootingBubble.y);
        } else {
          // Hit the top
          finalPosition = findGridPosition(newShootingBubble.x, BUBBLE_RADIUS);
        }

        const newBubble = {
          ...finalPosition,
          color: newShootingBubble.color,
          id: `bubble-${Date.now()}`
        };

        const updatedBubbles = [...bubbles, newBubble];
        
        // Check for matches
        const { newBubbles, scoreToAdd } = checkMatches(newBubble, updatedBubbles);
        
        setBubbles(newBubbles);
        setScore(prev => prev + scoreToAdd);

        // Prepare next bubble
        setCurrentBubble({
          x: 400,
          y: 550,
          color: nextBubble.color,
          id: 'current'
        });
        setNextBubble({
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          id: 'next'
        });
        setShooting(false);
        setShootingBubble(null);

        // Check win condition
        if (newBubbles.length === 0) {
          setGameWon(true);
        }

        // Check game over
        const lowestBubble = newBubbles.reduce((max, bubble) => Math.max(max, bubble.y), 0);
        if (lowestBubble > 500) {
          setGameOver(true);
        }

        return;
      }

      // Continue animation if not collided
      if (newShootingBubble.y < 600) {
        setShootingBubble({ ...newShootingBubble });
        requestAnimationFrame(animate);
      } else {
        // Bubble went off screen - game over
        setGameOver(true);
        setShooting(false);
        setShootingBubble(null);
      }
    };

    setShootingBubble(newShootingBubble);
    animate();
  };

  return (
    <div className="bubble-game-container">
      <div className="game-header">
        <h2>Bubble Shooter</h2>
        <div className="game-info">
          <div className="score">Score: {score}</div>
          <div className="next-bubble">
            Next: <div className="bubble-preview" style={{ backgroundColor: nextBubble?.color }}></div>
          </div>
        </div>
      </div>

      <div className="game-area">
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          onMouseMove={handleMouseMove}
          onClick={shootBubble}
          className="game-canvas"
        />
        
        {(gameOver || gameWon) && (
          <div className="game-overlay">
            <div className="game-message">
              <h2>{gameWon ? '🎉 You Win! 🎉' : '💀 Game Over 💀'}</h2>
              <p>Final Score: {score}</p>
              <div className="game-buttons">
                <button onClick={initGame} className="restart-btn">
                  🔄 Play Again
                </button>
                <button onClick={onExit} className="exit-btn">
                  ← Back to Menu
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="game-controls">
        <button onClick={onExit} className="control-btn">
          ← Exit Game
        </button>
        <button onClick={initGame} className="control-btn">
          🔄 Restart
        </button>
      </div>
    </div>
  );
};

// Main Component
const BubbleShooter = () => {
  const [gameStarted, setGameStarted] = useState(false);

  if (!gameStarted) {
    return <GameLanding onStartGame={() => setGameStarted(true)} onExit={() => window.history.back()} />;
  }

  return <BubbleShooterGame onExit={() => setGameStarted(false)} />;
};

export default BubbleShooter;