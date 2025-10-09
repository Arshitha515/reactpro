import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();

  const categories = [
    { 
      id: 1, 
      name: 'Knowledge Based', 
      path: '/knowledge',
      games: ['Brain Teaser', 'Word Games', 'Treasure Hunt', 'Jigsaw Puzzle'],
      color: 'rgba(88, 204, 2, 0.8)',
      icon: '🧠',
      description: 'Challenge your mind and expand your knowledge with brain-boosting games',
      gradient: 'linear-gradient(135deg, rgba(88, 204, 2, 0.9), rgba(28, 176, 246, 0.9))'
    },
    { 
      id: 2, 
      name: 'Entertainment & Fun', 
      path: '/entertainment',
      games: ['Snakes and Ladder', 'Bubble Shooter', 'Ludo', 'Puzzle Games'],
      color: 'rgba(255, 200, 0, 0.8)',
      icon: '🎮',
      description: 'Relax and enjoy classic fun games for all ages',
      gradient: 'linear-gradient(135deg, rgba(255, 200, 0, 0.9), rgba(255, 75, 75, 0.9))'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Active Players' },
    { number: '100+', label: 'Games Available' },
    { number: '4.8', label: 'User Rating' }
  ];

  const handleCategorySelect = (path) => {
    navigate(path);
  };

  // Enhanced animation variants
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

  const itemVariants = {
    hidden: { y: 60, opacity: 0, scale: 0.8 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 15,
        duration: 0.8
      }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0, rotateX: -15 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        duration: 0.6
      }
    },
    hover: {
      y: -15,
      scale: 1.03,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const statVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 150,
        damping: 12,
        duration: 0.5
      }
    },
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 10
      }
    }
  };

  return (
    <div className="home-container">
      {/* Background with overlay */}
      <div className="background-overlay"></div>
      
      {/* Animated background elements */}
      <div className="background-elements">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      {/* Navigation Header */}
      <motion.header 
        className="main-header"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 120,
          damping: 15,
          duration: 0.8
        }}
      >
        <div className="header-container">
          <motion.div 
            className="logo"
            whileHover={{ 
              scale: 1.05,
              transition: { type: "spring", stiffness: 400 }
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="logo-icon">🎮</span>
            <span className="logo-text">GameHub</span>
          </motion.div>

          <nav className="navigation">
            <motion.button 
              className="nav-button active"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Home
            </motion.button>
            <motion.button 
              className="nav-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Leaderboards
            </motion.button>
            <motion.button 
              className="nav-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Achievements
            </motion.button>
          </nav>

          <motion.div 
            className="user-section"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ 
              delay: 0.5,
              type: "spring",
              stiffness: 120,
              damping: 15
            }}
          >
            <motion.div 
              className="user-profile"
              whileHover={{ scale: 1.05 }}
            >
              <div className="avatar">👤</div>
              <div className="user-info">
                <span className="username">Alex Johnson</span>
                <div className="level-badge">Level 15</div>
              </div>
            </motion.div>
            <motion.div 
              className="score-display"
              whileHover={{ scale: 1.05 }}
            >
              <span className="score">1,250</span>
              <span className="score-label">Points</span>
            </motion.div>
          </motion.div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 60, x: -30 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.3,
              type: "spring",
              stiffness: 100,
              damping: 15
            }}
          >
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Welcome to
              <span className="gradient-text"> GameHub</span>
            </motion.h1>
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              Discover amazing games that challenge your mind and entertain your soul. 
              Join thousands of players in our immersive gaming experience.
            </motion.p>
            
            {/* Stats */}
            <motion.div 
              className="stats-container"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  className="stat-card"
                  variants={statVariants}
                  whileHover="hover"
                  custom={index}
                >
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            className="hero-visual"
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.5,
              type: "spring",
              stiffness: 100,
              damping: 15
            }}
          >
            <div className="floating-game-cards">
              <motion.div 
                className="game-card-preview card-1"
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                🎯
              </motion.div>
              <motion.div 
                className="game-card-preview card-2"
                whileHover={{ scale: 1.2, rotate: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                🧩
              </motion.div>
              <motion.div 
                className="game-card-preview card-3"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                🎲
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <h2 className="section-title">Game Categories</h2>
            <p className="section-description">
              Choose from our carefully curated collection of games
            </p>
          </motion.div>

          <motion.div 
            className="categories-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                className="category-card"
                variants={cardVariants}
                whileHover="hover"
                custom={index}
              >
                <div 
                  className="card-background"
                  style={{ background: category.gradient }}
                ></div>
                
                <div className="card-content">
                  <div className="category-icon-container">
                    <motion.span 
                      className="category-icon"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      {category.icon}
                    </motion.span>
                  </div>
                  
                  <div className="category-info">
                    <h3 className="category-name">{category.name}</h3>
                    <p className="category-description">{category.description}</p>
                  </div>

                  <div className="games-preview">
                    <div className="games-tags">
                      {category.games.slice(0, 3).map((game, gameIndex) => (
                        <motion.span 
                          key={gameIndex} 
                          className="game-tag"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {game}
                        </motion.span>
                      ))}
                      {category.games.length > 3 && (
                        <motion.span 
                          className="game-tag more"
                          whileHover={{ scale: 1.1 }}
                        >
                          +{category.games.length - 3} more
                        </motion.span>
                      )}
                    </div>
                  </div>

                  <motion.button 
                    className="explore-button"
                    onClick={() => handleCategorySelect(category.path)}
                    whileHover={{ 
                      scale: 1.05,
                      transition: { type: "spring", stiffness: 400 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>Explore Games</span>
                    <span className="arrow">→</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <h2 className="section-title">Why Choose GameHub?</h2>
          </motion.div>

          <motion.div 
            className="features-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {[
              { icon: '⚡', title: 'Fast Loading', description: 'Instant game access with optimized performance' },
              { icon: '🛡️', title: 'Safe & Secure', description: 'Your data and progress are always protected' },
              { icon: '🏆', title: 'Competitive', description: 'Compete with players worldwide on leaderboards' },
              { icon: '📱', title: 'Mobile Friendly', description: 'Play seamlessly on any device' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                variants={cardVariants}
                whileHover="hover"
                custom={index}
              >
                <motion.div 
                  className="feature-icon"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="container">
          <div className="footer-content">
            <motion.div 
              className="footer-logo"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <span className="logo-icon">🎮</span>
              <span className="logo-text">GameHub</span>
            </motion.div>
            <motion.p 
              className="footer-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.7 }}
            >
              © 2024 GameHub. All rights reserved. Built with ❤️ for gamers worldwide.
            </motion.p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;