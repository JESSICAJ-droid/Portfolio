import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system
    const particles = [];
  const particleCount = 24;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
  this.size = Math.random() * 2 + 0.5;
  this.opacity = Math.random() * 0.3 + 0.1;
  this.color = Math.random() > 0.5 ? '#a78bfa' : '#22d3ee';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw connections
      particles.forEach((particle, i) => {
        particles.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.save();
            ctx.globalAlpha = (100 - distance) / 100 * 0.07;
            ctx.strokeStyle = '#a78bfa';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.stroke();
            ctx.restore();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      {/* Darkest Background */}
      <div className="fixed inset-0 bg-black" />
      
      {/* Minimal dark overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-green-900/5 via-transparent to-pink-900/5" />
      
      {/* Subtle animated gradient */}
      <motion.div
        className="fixed inset-0 opacity-8"
        style={{
          background: 'linear-gradient(-45deg, rgba(34, 197, 94, 0.1), rgba(236, 72, 153, 0.1), rgba(22, 163, 74, 0.1), rgba(244, 114, 182, 0.1))',
          backgroundSize: '400% 400%',
          backdropFilter: 'blur(1px)',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      {/* Minimal texture */}
      <div 
        className="fixed inset-0 opacity-5"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)
          `,
          backdropFilter: 'blur(2px)',
        }}
      />

      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none opacity-40"
        style={{ zIndex: 1 }}
      />

      {/* Cute Robots Background - Limited Number */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`robot-${i}`}
            className="absolute opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, 150, -100, 50, 0],
              y: [0, -150, 100, -50, 0],
              scale: [0.8, 1.2, 0.6, 1, 0.8],
              rotate: [0, 15, -15, 10, 0],
            }}
            transition={{
              duration: 20 + i * 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 2,
            }}
          >
            {/* Cute Robot Body */}
            <div className="relative">
              <div className="w-14 h-18 bg-gradient-to-b from-green-400 to-pink-500 rounded-2xl relative shadow-lg">
                {/* Cute Robot Head */}
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-pink-500 rounded-xl">
                  {/* Cute Eyes */}
                  <div className="absolute top-2 left-2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="absolute top-2 right-2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  {/* Smile */}
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-green-400 rounded-full opacity-60"></div>
                </div>
                
                {/* Cute Arms */}
                <div className="absolute top-3 -left-3 w-4 h-10 bg-green-500 rounded-l-2xl"></div>
                <div className="absolute top-3 -right-3 w-4 h-10 bg-green-500 rounded-r-2xl"></div>
                
                {/* Cute Legs */}
                <div className="absolute -bottom-3 left-3 w-4 h-7 bg-pink-400 rounded-t-2xl"></div>
                <div className="absolute -bottom-3 right-3 w-4 h-7 bg-pink-400 rounded-t-2xl"></div>
                
                {/* Cute Antenna */}
                <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 w-1 h-5 bg-green-400 rounded-full">
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-pink-500 rounded-full animate-ping"></div>
                </div>
                
                {/* Heart decoration */}
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 text-pink-400 text-xs animate-pulse">♥</div>
              </div>
            </div>
          </motion.div>
        ))}
        
        {/* Additional smaller cute robots */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`mini-robot-${i}`}
            className="absolute opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, 100, -80, 30, 0],
              y: [0, -100, 80, -30, 0],
              scale: [0.6, 1, 0.4, 0.8, 0.6],
              rotate: [0, 20, -20, 10, 0],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 1.5,
            }}
          >
            {/* Cute Mini Robot */}
            <div className="relative">
              <div className="w-10 h-12 bg-gradient-to-b from-green-400 to-pink-500 rounded-lg relative shadow-md">
                {/* Cute Mini Head */}
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-pink-500 rounded-lg">
                  {/* Cute Mini Eyes */}
                  <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                  {/* Mini Smile */}
                  <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-3 h-0.5 bg-green-400 rounded-full opacity-60"></div>
                </div>
                
                {/* Cute Mini Antenna */}
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-0.5 h-4 bg-green-400 rounded-full">
                  <div className="absolute -top-0.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-pink-500 rounded-full animate-ping"></div>
                </div>
                
                {/* Mini Heart */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-pink-400 text-xs animate-pulse">♥</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Subtle Grid Pattern */}
      <motion.div
        className="fixed inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.05) 1px, transparent 1px),
            linear-gradient(rgba(236, 72, 153, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(236, 72, 153, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '120px 120px, 120px 120px, 60px 60px, 60px 60px',
          backdropFilter: 'blur(0.5px)',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '120px 120px', '0px 0px'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Subtle Floating Code Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {['</>', '{}', '[]', '()', '=>', '&&'].map((symbol, i) => (
          <motion.div
            key={`code-${i}`}
            className="absolute font-mono text-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              color: i % 2 === 0 ? 'rgba(34, 197, 94, 0.1)' : 'rgba(236, 72, 153, 0.1)'
            }}
            animate={{
              y: [0, -80, 0],
              opacity: [0.05, 0.2, 0.05],
              rotate: [0, 360, 0],
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 2,
            }}
          >
            {symbol}
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default AnimatedBackground;
