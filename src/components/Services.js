import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiCode, 
  FiSmartphone, 
  FiLayers, 
  FiCloud, 
  FiTrendingUp,
  FiHeadphones
} from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: FiCode,
      title: "Game Development",
      description: "Creating engaging and interactive games using modern game development frameworks and engines with focus on performance and user experience.",
      features: ["Unity Development", "Game Design", "Performance Optimization", "Cross-Platform"],
      color: "blue"
    },
    {
      id: 2,
      icon: FiCode,
      title: "Web Development",
      description: "Building modern, responsive web applications using React, Node.js, and other cutting-edge technologies for optimal performance.",
      features: ["React Applications", "Responsive Design", "Performance Optimization", "Modern Frameworks"],
      color: "green"
    },
    {
      id: 3,
      icon: FiSmartphone,
      title: "Mobile Apps",
      description: "Developing native and cross-platform mobile applications for iOS and Android using Flutter and React Native.",
      features: ["Flutter Development", "Cross-Platform", "App Store Deployment", "Native Performance"],
      color: "purple"
    },
    {
      id: 4,
      icon: FiCloud,
      title: "Management Systems",
      description: "Building comprehensive management systems for businesses including POS, CRM, inventory, and financial management solutions.",
      features: ["Custom Solutions", "Database Design", "Dashboard Analytics", "System Integration"],
      color: "orange"
    },
    {
      id: 5,
      icon: FiTrendingUp,
      title: "Hardware & Laptop Repair",
      description: "Professional hardware repair services for laptops, PCs, and other computer equipment with quick turnaround times.",
      features: ["Laptop Repair", "PC Troubleshooting", "Hardware Diagnostics", "Component Replacement"],
      color: "pink"
    },
    {
      id: 6,
      icon: FiHeadphones,
      title: "Technical Consulting",
      description: "Providing expert technical consultation and problem-solving services across multiple technology domains and platforms.",
      features: ["Technology Assessment", "Solution Architecture", "Performance Analysis", "Best Practices"],
      color: "indigo"
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: {
        bg: "bg-blue-100 dark:bg-blue-900/30",
        text: "text-blue-600 dark:text-blue-400",
        border: "border-blue-200 dark:border-blue-800",
        hover: "hover:bg-blue-50 dark:hover:bg-blue-900/50"
      },
      green: {
        bg: "bg-green-100 dark:bg-green-900/30",
        text: "text-green-600 dark:text-green-400",
        border: "border-green-200 dark:border-green-800",
        hover: "hover:bg-green-50 dark:hover:bg-green-900/50"
      },
      purple: {
        bg: "bg-purple-100 dark:bg-purple-900/30",
        text: "text-purple-600 dark:text-purple-400",
        border: "border-purple-200 dark:border-purple-800",
        hover: "hover:bg-purple-50 dark:hover:bg-purple-900/50"
      },
      orange: {
        bg: "bg-orange-100 dark:bg-orange-900/30",
        text: "text-orange-600 dark:text-orange-400",
        border: "border-orange-200 dark:border-orange-800",
        hover: "hover:bg-orange-50 dark:hover:bg-orange-900/50"
      },
      pink: {
        bg: "bg-pink-100 dark:bg-pink-900/30",
        text: "text-pink-600 dark:text-pink-400",
        border: "border-pink-200 dark:border-pink-800",
        hover: "hover:bg-pink-50 dark:hover:bg-pink-900/50"
      },
      indigo: {
        bg: "bg-indigo-100 dark:bg-indigo-900/30",
        text: "text-indigo-600 dark:text-indigo-400",
        border: "border-indigo-200 dark:border-indigo-800",
        hover: "hover:bg-indigo-50 dark:hover:bg-indigo-900/50"
      }
    };
    return colors[color];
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
      opacity: 1
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800/50">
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
            My Services
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            I offer a comprehensive range of services to help bring your digital vision to life
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const colors = getColorClasses(service.color);
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.2 }
                }}
                className={`bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border ${colors.border} ${colors.hover} transition-all duration-300 group`}
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`inline-flex p-4 rounded-lg ${colors.bg} mb-6`}
                >
                  <service.icon className={`w-8 h-8 ${colors.text}`} />
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: featureIndex * 0.1 }}
                      className="flex items-center text-sm text-gray-600 dark:text-gray-300"
                    >
                      <div className={`w-2 h-2 rounded-full ${colors.bg} mr-3`}></div>
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                {/* Hover Effect */}
                <motion.div
                  className={`mt-6 p-4 rounded-lg ${colors.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                >
                  <p className={`text-sm font-medium ${colors.text}`}>
                    Ready to get started? Let's discuss your project!
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
          >
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Let's work together to bring your ideas to life with cutting-edge technology and thoughtful design.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Process Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-2xl font-bold text-center mb-12 text-gray-900 dark:text-white"
          >
            My Process
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", description: "Understanding your needs and goals" },
              { step: "02", title: "Planning", description: "Creating a detailed project roadmap" },
              { step: "03", title: "Development", description: "Building your solution with best practices" },
              { step: "04", title: "Launch", description: "Testing, deployment, and ongoing support" }
            ].map((phase, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center relative"
              >
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {phase.step}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {phase.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {phase.description}
                </p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 opacity-30"></div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
