import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React frontend, Node.js backend, and MongoDB database. Features include user authentication, payment integration, and admin dashboard.',
      image: '/api/placeholder/400/300',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: '#',
      live: '#',
      category: 'Full Stack',
      featured: true
    },
    {
      title: 'Content Management System',
      description: 'A modern CMS built with Django and React. Allows content creators to manage articles, images, and multimedia content with a beautiful, responsive interface.',
      image: '/api/placeholder/400/300',
      technologies: ['Django', 'React', 'PostgreSQL', 'AWS'],
      github: '#',
      live: '#',
      category: 'Backend',
      featured: true
    },
    {
      title: 'Interactive Portfolio',
      description: 'A creative portfolio website with animated backgrounds, particle effects, and smooth transitions. Built with React and Framer Motion for stunning visual effects.',
      image: '/api/placeholder/400/300',
      technologies: ['React', 'Framer Motion', 'TailwindCSS', 'Three.js'],
      github: '#',
      live: '#',
      category: 'Frontend',
      featured: true
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      image: '/api/placeholder/400/300',
      technologies: ['React', 'Socket.io', 'Express', 'MySQL'],
      github: '#',
      live: '#',
      category: 'Full Stack',
      featured: false
    },
    {
      title: 'Digital Art Gallery',
      description: 'An online art gallery showcasing digital artwork with advanced filtering, search functionality, and artist profiles. Built with modern web technologies.',
      image: '/api/placeholder/400/300',
      technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'Cloudinary'],
      github: '#',
      live: '#',
      category: 'Frontend',
      featured: false
    },
    {
      title: 'API Documentation Platform',
      description: 'A comprehensive API documentation platform with interactive testing, code examples, and developer-friendly interface.',
      image: '/api/placeholder/400/300',
      technologies: ['Vue.js', 'Python', 'FastAPI', 'Docker'],
      github: '#',
      live: '#',
      category: 'Backend',
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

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

  const ProjectCard = ({ project, index }) => (
    <motion.div
      variants={itemVariants}
      whileHover={{ 
        scale: 1.02,
        y: -10,
        boxShadow: '0 25px 50px rgba(139, 92, 246, 0.3)'
      }}
      className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden">
        {/* Placeholder for project image */}
        <div className="w-full h-full bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-neon-cyan rounded-full mx-auto mb-2 flex items-center justify-center">
              <FaCode className="text-2xl text-white" />
            </div>
            <p className="text-gray-300 text-sm">Project Preview</p>
          </div>
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          <motion.a
            href={project.github}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 glass-card rounded-full hover:neon-glow transition-all duration-200"
          >
            <FaGithub className="text-white text-xl" />
          </motion.a>
          <motion.a
            href={project.live}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 glass-card rounded-full hover:neon-glow transition-all duration-200"
          >
            <FaExternalLinkAlt className="text-white text-xl" />
          </motion.a>
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-neon-purple/80 backdrop-blur-sm rounded-full text-white text-xs font-medium">
            {project.category}
          </span>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-purple transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="px-2 py-1 bg-white/10 backdrop-blur-sm rounded text-xs text-gray-300 border border-white/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <motion.a
            href={project.github}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-2 px-4 glass-card rounded-lg text-center text-sm font-medium text-white hover:neon-glow transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <FaGithub />
            <span>Code</span>
          </motion.a>
          <motion.a
            href={project.live}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-2 px-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-lg text-center text-sm font-medium text-white hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <FaExternalLinkAlt />
            <span>Live</span>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="projects" className="py-20 relative">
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
            <span className="neon-text">Featured Projects</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            A showcase of my recent work combining creativity with technical expertise
          </motion.p>
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {featuredProjects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </motion.div>

        {/* Other Projects */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.h3
            variants={itemVariants}
            className="text-3xl font-bold text-center mb-8"
          >
            <span className="neon-text">More Projects</span>
          </motion.h3>
          
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {otherProjects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </motion.div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.div
            variants={itemVariants}
            className="glass-card p-8 rounded-2xl max-w-2xl mx-auto"
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Interested in working together?
            </h3>
            <p className="text-gray-300 mb-6">
              I'm always excited to take on new challenges and create amazing digital experiences.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full font-semibold text-white hover:shadow-lg transition-all duration-300"
            >
              Let's Collaborate
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
