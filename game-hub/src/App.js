import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './App.css';
import Home from './pages/Home';
import KnowledgeCategory from './pages/KnowledgeCategory';
import EntertainmentCategory from './pages/EntertainmentCategory';
import SnakesLadder from './games/SnakeLadder/SnakesLadder';
import BubbleShooter from './games/BubbleShooter/BubbleShooter';
import Ludo from './games/Ludo/Ludo';
import BrainTeaser from './games/BrainTeaser/BrainTeaser';
import PageTransition from './components/PageTransition';
import WordGame from './games/WordGame/WordGame';

// Add this route inside your Routes component:

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/knowledge" element={<PageTransition><KnowledgeCategory /></PageTransition>} />
        <Route path="/entertainment" element={<PageTransition><EntertainmentCategory /></PageTransition>} />
        <Route path="/snakes-ladder" element={<PageTransition><SnakesLadder /></PageTransition>} />
        <Route path="/bubble-shooter" element={<PageTransition><BubbleShooter /></PageTransition>} />
        <Route path="/ludo" element={<PageTransition><Ludo /></PageTransition>} />
        <Route path="/brain-teaser" element={<PageTransition><BrainTeaser /></PageTransition>} />
<Route path="/word-games" element={<WordGame />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;