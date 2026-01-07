import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiEye, FiX, FiArrowRight } from 'react-icons/fi';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  // ONLY THE 3 PROJECTS WITH REAL IMAGES
  const projects = [
    {
      id: 1,
      title: "Ansar Portal",
      description: "Mobile app for Ansar town community with local news, offers, and shop directory.",
      longDescription: "A comprehensive mobile application serving the Ansar town community with local news updates, business offers, and a complete directory of shops and services. The app helps residents stay connected with their community and discover local businesses. Features real-time updates, user-friendly interface, and seamless navigation for enhanced user experience.",
      image: "/images/unnamed.d9b703e5145328ada0ab.webp",
      technologies: ["Flutter",  "Play Store", "Real-time Updates"],
      category: "Mobile App",
      demoUrl: "https://play.google.com/store/apps/details?id=com.topcoders.ansarportal&pli=1",
      status: "Published",
      gradientFrom: "from-blue-500",
      gradientTo: "to-cyan-500"
    },
    {
      id: 2,
      title: "Shaalan 4 Hardware",
      description: "Customer app for hardware store with products, offers, and easy store access.",
      longDescription: "A customer-focused mobile application for Shaalan 4 Hardware store, featuring comprehensive product catalogs, special offers, store information, and easy access to hardware products and services. The app enhances the shopping experience for hardware customers with intuitive design and seamless functionality.",
      image: "/images/unnamed (6).70d58e008d7c8b69cf09.webp",
      technologies: ["Flutter", "Play Store", "E-commerce"],
      category: "Mobile App",
      demoUrl: "https://play.google.com/store/apps/details?id=com.shaalan.shaalanforhardware",
      status: "Published",
      gradientFrom: "from-purple-500",
      gradientTo: "to-pink-500"
    },
    {
      id: 3,
      title: "Barbish Institution",
      description: "Educational platform with courses, services, blog, AI tools, and learning sessions.",
      longDescription: "A comprehensive educational web platform offering online courses, educational services, informative blog content, AI-powered learning tools, and recorded educational sessions. Designed to provide a complete digital learning experience with modern teaching methodologies and interactive content delivery.",
      image: "/images/logo.bfad322873b7d704ca35.935fb010c573fa960fa2.png",
      technologies: ["React", "TailwindCSS", "Node.js", "AI Integration"],
      category: "Web Platform",
      demoUrl: "https://www.barbish-institution.com/",
      status: "Live",
      gradientFrom: "from-emerald-500",
      gradientTo: "to-teal-500"
    }
  ];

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
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="projects" className="py-20 bg-gray-900">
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
            className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text mb-4"
          >
            Featured Projects
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-gray-300 max-w-3xl mx-auto"
          >
            My published mobile apps and live web platforms showcasing expertise in modern development
          </motion.p>
          <motion.div 
            variants={itemVariants}
            className="mt-8 flex justify-center"
          >
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-1 w-24 rounded-full"></div>
          </motion.div>
        </motion.div>

        {/* Projects Grid - Only 3 projects */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover="hover"
              className="group relative"
            >
              <div className="relative bg-gray-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500">
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradientFrom} ${project.gradientTo} opacity-20`}></div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      project.status === 'Published' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-blue-500 text-white'
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex space-x-3">
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="flex-1 bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-2 rounded-lg font-medium hover:bg-white/30 transition-all duration-300 flex items-center justify-center space-x-2"
                        >
                          <FiEye size={16} />
                          <span>Details</span>
                        </button>
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 bg-blue-500/80 backdrop-blur-md border border-blue-400/30 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-500 transition-all duration-300 flex items-center justify-center space-x-2"
                        >
                          <FiExternalLink size={16} />
                          <span>Visit</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <span className="text-sm text-gray-400 bg-gray-700 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-xs font-medium bg-gray-700 text-gray-300 rounded-full hover:bg-gray-600 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-3 py-1 text-xs font-medium bg-blue-500/20 text-blue-400 rounded-full">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full bg-gradient-to-r from-gray-700 to-gray-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-300 flex items-center justify-center space-x-2 group-hover:shadow-lg"
                  >
                    <span>Learn More</span>
                    <FiArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-300 mb-6">
            Ready to build your next mobile app or web platform?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            <span>Start Your Project</span>
            <FiArrowRight size={18} />
          </a>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative">
                {/* Modal Header */}
                <div className="relative h-64 overflow-hidden rounded-t-2xl">
                  <div className={`absolute inset-0 bg-gradient-to-br ${selectedProject.gradientFrom} ${selectedProject.gradientTo} opacity-30`}></div>
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white p-2 rounded-full hover:bg-black/70 transition-all duration-300"
                  >
                    <FiX size={20} />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-3xl font-bold text-white mb-2">
                        {selectedProject.title}
                      </h3>
                      <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        selectedProject.status === 'Published' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-blue-500 text-white'
                      }`}>
                        {selectedProject.status}
                      </span>
                    </div>
                    <span className="text-lg text-gray-300 bg-gray-700 px-4 py-2 rounded-full">
                      {selectedProject.category}
                    </span>
                  </div>

                  <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                    {selectedProject.longDescription}
                  </p>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-white mb-4">Technologies Used</h4>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg font-medium hover:bg-gray-600 transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <FiExternalLink size={18} />
                      <span>View Live Project</span>
                    </a>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="flex-1 bg-gray-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-600 transition-all duration-300"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
