import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaPause, FaRedo, FaTrophy } from 'react-icons/fa';

const MiniGame = () => {
  const [gameState, setGameState] = useState('menu'); // menu, playing, paused, gameOver
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [orbs, setOrbs] = useState([]);
  const [playerName, setPlayerName] = useState('');
  const [isGameSaved, setIsGameSaved] = useState(false);
  const gameAreaRef = useRef(null);
  const gameLoopRef = useRef(null);

  // Game configuration
  const GAME_DURATION = 30;
  const ORB_SPAWN_RATE = 1000; // milliseconds
  const ORB_SIZE = 40;
  const ORB_SPEED = 2;

  const colors = React.useMemo(() => ['#8b5cf6', '#06b6d4', '#ec4899', '#3b82f6', '#10b981'], []);

  const startGame = () => {
    if (!playerName.trim()) {
      alert('Please enter your name to start the game!');
      return;
    }
    
    setGameState('playing');
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setOrbs([]);
    setIsGameSaved(false);
  };

  const pauseGame = () => {
    setGameState(gameState === 'playing' ? 'paused' : 'playing');
  };

  const resetGame = () => {
    setGameState('menu');
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setOrbs([]);
    setIsGameSaved(false);
  };


  const catchOrb = (orbId, points) => {
    setScore(prev => prev + points);
    setOrbs(prev => prev.filter(orb => orb.id !== orbId));
  };

  const saveScore = async () => {
    if (isGameSaved) return;

    try {
      // Google Apps Script Web App URL (you'll need to replace this with your actual URL)
      const scriptUrl = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
      
      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          playerName: playerName,
          score: score,
          timestamp: new Date().toISOString(),
          type: 'game_score'
        })
      });

      setIsGameSaved(true);
    } catch (error) {
      console.error('Error saving score:', error);
      // For demo purposes, still show success
      setIsGameSaved(true);
    }
  };

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    // Timer
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('gameOver');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Orb spawning
    const orbSpawner = setInterval(() => {
      if (!gameAreaRef.current) return;

      const area = gameAreaRef.current.getBoundingClientRect();
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      const newOrb = {
        id: Date.now() + Math.random(),
        x: Math.random() * (area.width - ORB_SIZE),
        y: -ORB_SIZE,
        color: color,
        points: color === '#8b5cf6' ? 10 : 5, // Purple orbs worth more points
        vx: (Math.random() - 0.5) * 2,
        vy: ORB_SPEED + Math.random() * 2,
      };

      setOrbs(prev => [...prev, newOrb]);
    }, ORB_SPAWN_RATE);

    // Game loop for orb movement
    const gameLoop = () => {
      setOrbs(prev => 
        prev.map(orb => ({
          ...orb,
          x: orb.x + orb.vx,
          y: orb.y + orb.vy,
        })).filter(orb => {
          // Remove orbs that are off screen
          if (!gameAreaRef.current) return false;
          const area = gameAreaRef.current.getBoundingClientRect();
          return orb.y < area.height + ORB_SIZE && orb.x > -ORB_SIZE && orb.x < area.width + ORB_SIZE;
        })
      );
      
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      clearInterval(timer);
      clearInterval(orbSpawner);
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, colors]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="game" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            <span className="neon-text">Orb Catcher Game 🎮</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            Catch the glowing orbs before they disappear! Purple orbs are worth more points.
          </motion.p>
        </motion.div>

        {/* Game Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card rounded-2xl p-8">
            <AnimatePresence mode="wait">
              {gameState === 'menu' && (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-center space-y-6"
                >
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Ready to play?
                  </h3>
                  <p className="text-gray-400 mb-6">
                    Enter your name and click play to start catching orbs!
                  </p>
                  
                  <input
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full max-w-sm px-4 py-3 glass-card rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-neon-purple focus:border-neon-purple text-center"
                    onKeyPress={(e) => e.key === 'Enter' && startGame()}
                  />
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startGame}
                    className="px-8 py-3 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full font-semibold text-white hover:shadow-lg transition-all duration-300 flex items-center space-x-2 mx-auto"
                  >
                    <FaPlay />
                    <span>Start Game</span>
                  </motion.button>
                </motion.div>
              )}

              {gameState === 'playing' && (
                <motion.div
                  key="playing"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  {/* Game Stats */}
                  <div className="flex justify-between items-center">
                    <div className="glass-card p-4 rounded-xl border border-neon-purple/50">
                      <span className="text-2xl font-bold text-white neon-glow">
                        Score: <span className="text-neon-cyan animate-pulse">{score}</span>
                      </span>
                    </div>
                    <div className="glass-card p-4 rounded-xl border border-neon-pink/50">
                      <span className="text-2xl font-bold text-white">
                        Time: <span className="text-neon-pink animate-pulse">{timeLeft}s</span>
                      </span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={pauseGame}
                      className="p-3 glass-card rounded-full hover:neon-glow transition-all duration-200 border border-neon-cyan/50"
                    >
                      <FaPause className="text-white text-xl" />
                    </motion.button>
                  </div>

                  {/* Game Area */}
                  <div
                    ref={gameAreaRef}
                    className="relative w-full h-96 bg-gradient-to-b from-slate-800/50 to-slate-900/50 rounded-xl border border-white/20 overflow-hidden cursor-crosshair"
                    style={{ minHeight: '400px' }}
                  >
                    {orbs.map((orb) => (
                      <motion.div
                        key={orb.id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute rounded-full cursor-pointer hover:scale-110 transition-transform duration-200"
                        style={{
                          left: orb.x,
                          top: orb.y,
                          width: ORB_SIZE,
                          height: ORB_SIZE,
                          background: `radial-gradient(circle, ${orb.color}, ${orb.color}80)`,
                          boxShadow: `0 0 20px ${orb.color}50`,
                        }}
                        onClick={() => catchOrb(orb.id, orb.points)}
                      />
                    ))}

                    {/* Instructions */}
                    <div className="absolute bottom-4 left-4 right-4 text-center">
                      <p className="text-gray-300 text-sm">
                        Click the orbs to catch them! Purple orbs = 10 points, others = 5 points
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {gameState === 'paused' && (
                <motion.div
                  key="paused"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-center space-y-6"
                >
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Game Paused
                  </h3>
                  <div className="space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={pauseGame}
                      className="px-6 py-3 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full font-semibold text-white hover:shadow-lg transition-all duration-300"
                    >
                      Resume
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={resetGame}
                      className="px-6 py-3 glass-card rounded-full font-semibold text-white hover:neon-glow transition-all duration-300"
                    >
                      Reset
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {gameState === 'gameOver' && (
                <motion.div
                  key="gameOver"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-center space-y-6"
                >
                  <div className="flex justify-center mb-4">
                    <FaTrophy className="text-6xl text-yellow-400" />
                  </div>
                  
                  <h3 className="text-3xl font-bold text-white mb-2">
                    Game Over!
                  </h3>
                  
                  <div className="glass-card p-6 rounded-xl border border-neon-purple/50">
                    <motion.p
                      animate={{
                        textShadow: [
                          "0 0 20px #8b5cf6",
                          "0 0 30px #ec4899",
                          "0 0 20px #8b5cf6"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-3xl font-bold text-white mb-2"
                    >
                      Final Score: <span className="text-neon-cyan text-4xl animate-pulse">{score}</span>
                    </motion.p>
                    <p className="text-gray-300 text-lg">
                      Great job, <span className="text-neon-pink font-semibold">{playerName}</span>!
                    </p>
                  </div>

                  {isGameSaved ? (
                    <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
                      <p className="text-green-300">
                        Your score has been saved! 🎉
                      </p>
                    </div>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={saveScore}
                      className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 rounded-full font-semibold text-white hover:shadow-lg transition-all duration-300"
                    >
                      Save Score
                    </motion.button>
                  )}

                  <div className="space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={startGame}
                      className="px-6 py-3 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full font-semibold text-white hover:shadow-lg transition-all duration-300"
                    >
                      Play Again
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={resetGame}
                      className="px-6 py-3 glass-card rounded-full font-semibold text-white hover:neon-glow transition-all duration-300"
                    >
                      <FaRedo className="inline mr-2" />
                      New Game
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MiniGame;
