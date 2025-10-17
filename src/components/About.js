import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaPalette, FaRocket, FaHeart } from 'react-icons/fa';


const About = () => {
  const passions = [
    {
      icon: FaCode,
      title: 'Full Stack Development',
      description: 'Building robust web applications with modern technologies',
      color: 'text-neon-blue'
    },
    {
      icon: FaPalette,
      title: 'Content Creation',
      description: 'Designing engaging digital experiences and visual content',
      color: 'text-neon-pink'
    },
    {
      icon: FaRocket,
      title: 'Innovation',
      description: 'Transforming creative ideas into digital solutions',
      color: 'text-neon-cyan'
    },
    {
      icon: FaHeart,
      title: 'User Experience',
      description: 'Creating meaningful interactions that users love',
      color: 'text-neon-purple'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="neon-text">About Me</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
          >
            I'm a passionate Digital Content Creator and Full Stack Developer who loves 
            bringing creative visions to life through technology. With a unique blend of 
            artistic sensibility and technical expertise, I specialize in creating 
            meaningful digital experiences that resonate with users.
          </motion.p>
        </motion.div>

        {/* Main Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-20"
        >
          {/* Left Side - Story */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 text-white">
                My Story
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                As a creative professional, I've always been fascinated by the intersection 
                of technology and art. My journey began with content creation, where I 
                discovered my love for visual storytelling and user experience design.
              </p>
              <p className="text-gray-300 leading-relaxed">
                This passion naturally evolved into full-stack development, where I now 
                combine my creative background with technical skills to build applications 
                that are not only functional but also beautiful and engaging.
              </p>
            </div>

            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 text-white">
                What Drives Me
              </h3>
              <p className="text-gray-300 leading-relaxed">
                I believe that great digital experiences come from understanding both the 
                technical possibilities and the human needs behind every project. Whether 
                I'm designing a user interface or architecting a backend system, I always 
                keep the end user at the center of my work.
              </p>
            </div>
          </motion.div>

          {/* Right Side - Image/Visual */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-80 h-80 glass-card rounded-2xl overflow-hidden border border-green-400"
              >
                {/* User Photo */}
                <img
                  src="/image/jes.jpg"
                  alt="Jessica J"
                  className="w-full h-full object-cover rounded-2xl border-4 border-green-400 shadow-lg"
                />
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="absolute -top-6 -right-6 w-12 h-12 glass-card rounded-full flex items-center justify-center border border-neon-pink/50"
              >
                <FaPalette className="text-neon-pink text-xl" />
              </motion.div>

              <motion.div
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -10, 10, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1
                }}
                className="absolute -bottom-6 -left-6 w-12 h-12 glass-card rounded-full flex items-center justify-center border border-neon-cyan/50"
              >
                <FaRocket className="text-neon-cyan text-xl" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Passion Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {passions.map((passion, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(139, 92, 246, 0.3)'
              }}
              className="glass-card p-6 rounded-xl text-center group hover:border-white/30 transition-all duration-300"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full glass-card flex items-center justify-center group-hover:neon-glow transition-all duration-300`}>
                <passion.icon className={`text-2xl ${passion.color}`} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                {passion.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {passion.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
