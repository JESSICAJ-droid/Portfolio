import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from 'react-icons/fa';

const Hero = () => {
  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/JESSICAJ-droid', color: 'hover:text-gray-300' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/jessica-j2901/', color: 'hover:text-blue-400' },
    { icon: FaInstagram, href: 'https://www.instagram.com/jessicaj_._/?hl=en', color: 'hover:text-cyan-400' },
    { icon: FaEnvelope, href: 'jessijhem@gmail.com', color: 'hover:text-pink-400' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.h1
              variants={itemVariants}
              className="text-3xl md:text-5xl font-extrabold mb-4 relative tracking-tight drop-shadow-lg"
            >
              <span className="neon-text animate-glow relative inline-block">
                <span
                  className="bg-gradient-to-r from-purple-500 via-pink-400 to-cyan-400 bg-clip-text text-transparent relative z-10 font-extrabold"
                  style={{
                    WebkitTextStroke: '0.5px rgba(0,0,0,0.15)',
                    textShadow: '0 2px 12px rgba(236,72,153,0.3), 0 1px 4px rgba(34,197,94,0.2)'
                  }}
                >
                  Jessica J
                </span>
                
                {/* Enhanced background glow for better visibility */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.4, 0.8, 0.4]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-r from-white/20 via-green-400/30 to-pink-500/30 blur-2xl rounded-lg -z-10"
                />
                
                {/* Additional glow layer */}
                <motion.div
                  animate={{
                    scale: [1.1, 1.3, 1.1],
                    opacity: [0.2, 0.5, 0.2]
                  }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute inset-0 bg-gradient-to-r from-green-400 via-pink-500 to-green-400 blur-3xl rounded-lg -z-20"
                />
                
                {/* Enhanced floating particles around name */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      x: [0, 30, -20, 0],
                      y: [0, -20, 15, 0],
                      rotate: [0, 180, 360, 0],
                      scale: [0.5, 1, 0.5],
                      opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                      duration: 4 + i,
                      repeat: Infinity,
                      delay: i * 0.5
                    }}
                    className="absolute w-3 h-3 rounded-full shadow-lg"
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${30 + (i % 2) * 40}%`,
                      background: i % 2 === 0 ? '#22c55e' : '#ec4899',
                      boxShadow: i % 2 === 0 ? '0 0 10px rgba(34, 197, 94, 0.8)' : '0 0 10px rgba(236, 72, 153, 0.8)'
                    }}
                  />
                ))}
              </span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-2xl md:text-3xl font-semibold mb-4 relative"
            >
              <span className="bg-gradient-to-r from-neon-purple via-neon-pink to-neon-cyan bg-clip-text text-transparent">
                Digital Content & Full Stack Associate
              </span>
              <motion.div
                animate={{
                  width: ["0%", "100%", "0%"]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mt-2 rounded-full"
              />
            </motion.h2>

            <motion.div
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl relative"
            >
              <motion.p
                animate={{
                  textShadow: [
                    "0 0 10px rgba(139, 92, 246, 0.5)",
                    "0 0 20px rgba(236, 72, 153, 0.5)",
                    "0 0 10px rgba(6, 182, 212, 0.5)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="relative"
              >
                <motion.span
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-block mr-2"
                >
                  ✨
                </motion.span>
                Turning ideas into digital magic
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="inline-block ml-1"
                >
                  ✨
                </motion.span>
              </motion.p>
              <motion.p
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-2"
              >
                Crafting beautiful experiences through code and creativity
              </motion.p>
              
              {/* Floating code symbols */}
              {['</>', '{}', '[]', '()'].map((symbol, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 0.7, 0.3],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3
                  }}
                  className="absolute text-neon-cyan/30 text-sm font-mono"
                  style={{
                    left: `${10 + i * 20}%`,
                    top: `${60 + (i % 2) * 20}%`
                  }}
                >
                  {symbol}
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: '0 0 40px rgba(139, 92, 246, 0.8)',
                  rotate: [0, 2, -2, 0]
                }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(139, 92, 246, 0.3)',
                    '0 0 30px rgba(236, 72, 153, 0.4)',
                    '0 0 20px rgba(139, 92, 246, 0.3)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full font-semibold text-white hover:shadow-lg transition-all duration-300 relative overflow-hidden group"
              >
                <motion.span
                  animate={{ x: [-100, 100] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                />
                <span className="relative z-10">Get In Touch</span>
              </motion.button>

              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  borderColor: 'rgba(6, 182, 212, 0.8)',
                  backgroundColor: 'rgba(6, 182, 212, 0.1)'
                }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  borderColor: [
                    'rgba(255, 255, 255, 0.2)',
                    'rgba(6, 182, 212, 0.5)',
                    'rgba(255, 255, 255, 0.2)'
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 glass-card border border-white/20 rounded-full font-semibold text-white hover:neon-glow transition-all duration-300 relative group"
              >
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 rounded-full"
                />
                <span className="relative z-10">View My Work</span>
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center lg:justify-start space-x-6 mt-8"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ 
                    scale: 1.3, 
                    y: -8,
                    rotate: 360,
                    boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)'
                  }}
                  whileTap={{ scale: 0.9 }}
                  animate={{
                    y: [0, -5, 0]
                  }}
                  transition={{
                    y: { duration: 2, repeat: Infinity, delay: index * 0.2 }
                  }}
                  className={`text-2xl text-gray-400 transition-all duration-300 glass-card p-3 rounded-full hover:neon-glow ${social.color} relative group`}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-neon-purple/20 to-neon-cyan/20 rounded-full blur-sm"
                  />
                  <social.icon className="relative z-10" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Profile Image */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Profile Image Container */}
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  rotate: [0, 2, -2, 0]
                }}
                className="relative w-80 h-80 md:w-96 md:h-96"
              >
                {/* Multiple Glow Effects */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-r from-neon-purple via-neon-pink to-neon-cyan rounded-full blur-3xl"
                />
                
                <motion.div
                  animate={{
                    scale: [1.1, 1.3, 1.1],
                    opacity: [0.2, 0.4, 0.2]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute inset-0 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink rounded-full blur-2xl"
                />
                
                {/* Image Container */}
                <div className="relative w-full h-full glass-card rounded-full overflow-hidden border-4 border-white/20 hover:border-neon-purple/50 transition-all duration-300">
                  {/* Placeholder for Jessica's photo */}
                  <div className="w-full h-full bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 flex items-center justify-center relative">
                    <motion.div
                      animate={{
                        rotate: [0, 360]
                      }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-neon-purple/10 via-neon-pink/10 to-neon-cyan/10 rounded-full"
                    />
                    
                    <div className="text-center relative z-10">
                      {/* Stylish Profile Container */}
                      <motion.div
                        whileHover={{ scale: 1.05, rotateY: 15 }}
                        className="relative w-40 h-40 mx-auto mb-6"
                      >
                        {/* Outer rotating ring */}
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 w-full h-full rounded-full border-4 border-transparent bg-gradient-to-r from-green-400 via-pink-500 to-green-400 p-1"
                          style={{
                            background: 'conic-gradient(from 0deg, #4ade80, #ec4899, #4ade80)',
                            borderRadius: '50%'
                          }}
                        />
                        
                        {/* Middle ring */}
                        <motion.div
                          animate={{ rotate: -360 }}
                          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-2 w-full h-full rounded-full border-2 border-transparent bg-gradient-to-r from-pink-400 via-green-500 to-pink-400 p-1"
                          style={{
                            background: 'conic-gradient(from 180deg, #f472b6, #22c55e, #f472b6)',
                            borderRadius: '50%'
                          }}
                        />
                        
                        {/* Inner profile circle */}
                        <div className="absolute inset-4 w-full h-full bg-gradient-to-br from-black via-gray-900 to-black rounded-full flex items-center justify-center relative overflow-hidden shadow-2xl">
                          {/* Animated background */}
                          <motion.div
                            animate={{
                              scale: [1, 1.3, 1],
                              opacity: [0.3, 0.6, 0.3]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-pink-500/20 rounded-full"
                          />
                          {/* Profile Image */}
                          <img
                            src="../image/jesss.jpg"
                            alt="Profile"
                            className="w-full h-full object-cover rounded-full border-4 border-green-400 shadow-lg relative z-10"
                          />
                          {/* Floating particles inside */}
                          {[...Array(4)].map((_, i) => (
                            <motion.div
                              key={i}
                              animate={{
                                x: [0, 30, -20, 0],
                                y: [0, -20, 15, 0],
                                opacity: [0.3, 0.8, 0.3]
                              }}
                              transition={{
                                duration: 4 + i,
                                repeat: Infinity,
                                delay: i * 0.5
                              }}
                              className="absolute w-1 h-1 bg-green-400 rounded-full"
                              style={{
                                left: `${30 + i * 15}%`,
                                top: `${40 + (i % 2) * 20}%`
                              }}
                            />
                          ))}
                        </div>
                        
                        {/* Corner decorative elements */}
                        {[...Array(4)].map((_, i) => (
                          <motion.div
                            key={i}
                            animate={{
                              scale: [1, 1.2, 1],
                              rotate: [0, 180, 360]
                            }}
                            transition={{
                              duration: 3 + i,
                              repeat: Infinity,
                              delay: i * 0.3
                            }}
                            className="absolute w-3 h-3 rounded-full"
                            style={{
                              background: i % 2 === 0 ? '#22c55e' : '#ec4899',
                              left: i < 2 ? '-8px' : 'auto',
                              right: i >= 2 ? '-8px' : 'auto',
                              top: i % 2 === 0 ? '-8px' : 'auto',
                              bottom: i % 2 === 1 ? '-8px' : 'auto',
                              boxShadow: `0 0 10px ${i % 2 === 0 ? '#22c55e' : '#ec4899'}`
                            }}
                          />
                        ))}
                      </motion.div>
                      
                      <motion.p
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-gray-300 text-sm font-medium"
                        style={{
                          textShadow: '0 0 10px rgba(255, 255, 255, 0.5)'
                        }}
                      >
                        Digital Creator & Developer
                      </motion.p>
                    </div>
                  </div>
                </div>

                {/* Enhanced Floating Elements */}
                {[
                  { icon: '💻', color: 'neon-purple', position: '-top-4 -right-4', delay: 0 },
                  { icon: '✨', color: 'neon-cyan', position: '-bottom-4 -left-4', delay: 1 },
                  { icon: '🚀', color: 'neon-pink', position: 'top-1/2 -left-6', delay: 2 },
                  { icon: '⚡', color: 'neon-blue', position: 'top-1/4 -right-6', delay: 0.5 }
                ].map((element, index) => (
                  <motion.div
                    key={index}
                    animate={{ 
                      y: [0, -20, 0],
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      duration: 3 + index,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: element.delay
                    }}
                    className={`absolute ${element.position} w-16 h-16 glass-card rounded-full flex items-center justify-center border border-${element.color}/50 hover:neon-glow transition-all duration-300 cursor-pointer`}
                  >
                    <motion.span
                      animate={{
                        textShadow: [
                          `0 0 10px var(--${element.color})`,
                          `0 0 20px var(--${element.color})`,
                          `0 0 10px var(--${element.color})`
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className={`text-${element.color} text-2xl`}
                    >
                      {element.icon}
                    </motion.span>
                  </motion.div>
                ))}

                {/* Orbiting particles */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      rotate: [0, 360],
                      x: [0, 120, 0],
                      y: [0, 120, 0]
                    }}
                    transition={{
                      duration: 10 + i,
                      repeat: Infinity,
                      ease: "linear",
                      delay: i * 0.5
                    }}
                    className="absolute top-1/2 left-1/2 w-2 h-2 bg-neon-cyan rounded-full opacity-60"
                    style={{
                      transformOrigin: '0 0',
                      transform: `rotate(${i * 45}deg) translateX(60px)`
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
