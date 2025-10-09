import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import '../styles/Category.css';

const KnowledgeCategory = () => {
  const navigate = useNavigate();

  const games = [
    { id: 1, name: 'Brain Teaser', path: '/brain-teaser', icon: '🧠', type: 'brain' },
    { id: 2, name: 'Word Games', path: '/word-games', icon: '🔤', type: 'word' },
    { id: 3, name: 'Treasure Hunt', path: '/treasure-hunt', icon: '🏆', type: 'treasure' },
    { id: 4, name: 'Jigsaw Puzzle', path: '/jigsaw-puzzle', icon: '🧩', type: 'puzzle' }
  ];

  // Professional animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        duration: 0.8
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 60, 
      scale: 0.8,
      rotateX: -15
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        duration: 0.8
      }
    },
    hover: {
      y: -15,
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
        duration: 0.3
      }
    },
    tap: {
      scale: 0.95,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 15,
        duration: 0.8
      }
    }
  };

  const iconVariants = {
    hover: {
      scale: 1.2,
      rotate: 10,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 10,
        duration: 0.4
      }
    }
  };

  const textVariants = {
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.15,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  return (
    <div className="category-container">
      {/* Glassmorphism Background Elements */}
      <div className="glass-bubbles">
        <div className="glass-bubble bubble-1"></div>
        <div className="glass-bubble bubble-2"></div>
        <div className="glass-bubble bubble-3"></div>
      </div>

      {/* Enhanced Header */}
      <motion.header 
        className="category-header"
        variants={headerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.button 
          onClick={() => navigate('/')} 
          className="back-button"
          whileHover={{ 
            scale: 1.05,
            x: -10
          }}
          whileTap={{ scale: 0.95 }}
        >
          ← Back to Home
        </motion.button>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            delay: 0.3, 
            duration: 0.6,
            type: "spring",
            stiffness: 100
          }}
        >
          Knowledge Based Games
        </motion.h1>
        
        <div></div>
      </motion.header>

      {/* Enhanced Games Grid */}
      <motion.div 
        className="games-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {games.map((game, index) => (
          <motion.div
            key={game.id}
            className="game-card"
            data-game-type={game.type}
            variants={cardVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => navigate(game.path)}
            custom={index}
          >
            <motion.div 
              className="game-icon"
              variants={iconVariants}
              whileHover="hover"
            >
              {game.icon}
            </motion.div>
            
            <motion.h3
              variants={textVariants}
              whileHover="hover"
            >
              {game.name}
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              Challenge your mind and expand your knowledge
            </motion.p>

            {/* Highlighted Play Button */}
            <motion.div
              className="play-button"
              variants={buttonVariants}
              whileHover="hover"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.5 }}
              onClick={(e) => {
                e.stopPropagation();
                navigate(game.path);
              }}
            >
              Play Now →
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default KnowledgeCategory;