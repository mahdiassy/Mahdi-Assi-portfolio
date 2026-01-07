import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    } else {
      // Fallback: scroll to approximate position
      window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800"></div>
      
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center mb-8"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-1"
              />
              <div className="relative bg-gray-900 rounded-full p-2">
                <img
                  src="/images/profile-hero.jpg"
                  alt="Mahdi Assi"
                  className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Greeting */}
          <motion.div variants={itemVariants}>
            <p className="text-lg sm:text-xl text-gray-300 font-medium">
              Hello, I'm
            </p>
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold gradient-text mb-6">
              Mahdi Assi
            </h1>
          </motion.div>

          {/* Title */}
          <motion.div variants={itemVariants}>
            <h2 className="text-xl sm:text-2xl lg:text-3xl text-gray-300 font-medium mb-6">
              Founder of Top Coders
            </h2>
          </motion.div>

          {/* Description */}
          <motion.div variants={itemVariants}>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-8">
              Developer specialized in Game Development, Web, and Mobile Applications. 
              Experienced in building advanced management systems and published apps.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <button
              onClick={() => document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary inline-flex items-center gap-2"
            >
              <FiMail size={20} />
              View Projects
            </button>
            <button
              onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary inline-flex items-center gap-2"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            variants={itemVariants}
            className="flex justify-center space-x-6 mb-12"
          >
            <a
              href="https://github.com/mahdiassy"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 rounded-full text-gray-300 hover:text-blue-400 hover:bg-gray-700 transition-all duration-300 hover:scale-110"
            >
              <FiGithub size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/mahdi-assi-b04109307"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 rounded-full text-gray-300 hover:text-blue-400 hover:bg-gray-700 transition-all duration-300 hover:scale-110"
            >
              <FiLinkedin size={24} />
            </a>
            <a
              href="mailto:assimahdi1144@gmail.com"
              className="p-3 bg-gray-800 rounded-full text-gray-300 hover:text-blue-400 hover:bg-gray-700 transition-all duration-300 hover:scale-110"
            >
              <FiMail size={24} />
            </a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center"
          >
            <button
              onClick={scrollToAbout}
              className="group flex flex-col items-center space-y-2 text-gray-400 hover:text-blue-400 transition-colors duration-300"
            >
              <span className="text-sm font-medium">Scroll Down</span>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="p-2 rounded-full border-2 border-current group-hover:border-blue-400 transition-colors duration-300"
              >
                <FiArrowDown size={20} />
              </motion.div>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-10 left-10 w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 blur-xl"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute top-20 right-20 w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 blur-xl"
      />
    </section>
  );
};

export default Hero;
