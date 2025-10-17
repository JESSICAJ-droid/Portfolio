import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaNodeJs, 
  FaPython,
  FaGitAlt,
  FaFigma,
  FaDatabase,
  FaServer,
  FaMobile,
  FaCloud
} from 'react-icons/fa';
import { SiTailwindcss, SiDjango, SiMongodb, SiPostgresql } from 'react-icons/si';

const Skills = () => {
  const skills = [
    // Frontend
    { name: 'HTML5', icon: FaHtml5, level: 95, color: 'text-orange-500', category: 'Frontend' },
    { name: 'CSS3', icon: FaCss3Alt, level: 90, color: 'text-blue-500', category: 'Frontend' },
    { name: 'JavaScript', icon: FaJs, level: 88, color: 'text-yellow-500', category: 'Frontend' },
    { name: 'React', icon: FaReact, level: 92, color: 'text-cyan-400', category: 'Frontend' },
    { name: 'TailwindCSS', icon: SiTailwindcss, level: 85, color: 'text-cyan-300', category: 'Frontend' },
    
    // Backend
    { name: 'Node.js', icon: FaNodeJs, level: 80, color: 'text-green-500', category: 'Backend' },
    { name: 'Python', icon: FaPython, level: 82, color: 'text-blue-400', category: 'Backend' },
    { name: 'Django', icon: SiDjango, level: 75, color: 'text-green-600', category: 'Backend' },
    { name: 'PostgreSQL', icon: SiPostgresql, level: 78, color: 'text-blue-600', category: 'Backend' },
    { name: 'MongoDB', icon: SiMongodb, level: 70, color: 'text-green-400', category: 'Backend' },
    
    // Tools & Design
    { name: 'Git', icon: FaGitAlt, level: 85, color: 'text-red-500', category: 'Tools' },
    { name: 'Figma', icon: FaFigma, level: 88, color: 'text-purple-500', category: 'Tools' },
    { name: 'Database Design', icon: FaDatabase, level: 80, color: 'text-indigo-500', category: 'Tools' },
    { name: 'Server Management', icon: FaServer, level: 70, color: 'text-gray-500', category: 'Tools' },
    { name: 'Mobile Development', icon: FaMobile, level: 75, color: 'text-pink-500', category: 'Tools' },
    { name: 'Cloud Services', icon: FaCloud, level: 72, color: 'text-sky-500', category: 'Tools' },
  ];

  const categories = ['Frontend', 'Backend', 'Tools'];
  const categoryColors = {
    'Frontend': 'from-neon-purple to-neon-pink',
    'Backend': 'from-neon-cyan to-neon-blue',
    'Tools': 'from-neon-pink to-neon-purple'
  };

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
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="neon-text">Skills & Technologies</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            A comprehensive toolkit for creating amazing digital experiences
          </motion.p>
        </motion.div>

        {/* Skills by Category */}
        {categories.map((category, categoryIndex) => {
          const categorySkills = skills.filter(skill => skill.category === category);
          
          return (
            <motion.div
              key={category}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-16"
            >
              {/* Category Header */}
              <motion.div
                variants={itemVariants}
                className="text-center mb-8"
              >
                <h3 className={`text-2xl font-bold bg-gradient-to-r ${categoryColors[category]} bg-clip-text text-transparent mb-2`}>
                  {category}
                </h3>
                <div className={`w-24 h-1 bg-gradient-to-r ${categoryColors[category]} mx-auto rounded-full`} />
              </motion.div>

              {/* Skills Grid */}
              <motion.div
                variants={containerVariants}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
              >
                {categorySkills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{ 
                      scale: 1.05,
                      y: -10,
                      boxShadow: '0 20px 40px rgba(139, 92, 246, 0.3)'
                    }}
                    className="glass-card p-6 rounded-xl text-center group cursor-pointer"
                  >
                    {/* Icon */}
                    <div className="relative mb-4">
                      <div className="w-16 h-16 mx-auto rounded-full glass-card flex items-center justify-center group-hover:neon-glow transition-all duration-300">
                        <skill.icon className={`text-3xl ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                      </div>
                    </div>

                    {/* Skill Name */}
                    <h4 className="text-lg font-semibold text-white mb-3">
                      {skill.name}
                    </h4>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-700 rounded-full h-2 mb-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: index * 0.1 }}
                        className={`h-full bg-gradient-to-r ${categoryColors[category]} rounded-full`}
                      />
                    </div>

                    {/* Percentage */}
                    <span className="text-sm text-gray-400 font-medium">
                      {skill.level}%
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          );
        })}

        {/* Additional Info */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.div
            variants={itemVariants}
            className="glass-card p-8 rounded-2xl max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Continuous Learning
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Technology evolves rapidly, and so do I. I'm always exploring new frameworks, 
              tools, and methodologies to stay at the forefront of web development. Currently 
              diving deeper into cloud architecture, microservices, and advanced React patterns.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
