import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiCode, 
  FiSmartphone, 
  FiDatabase, 
  FiCloud, 
  FiTrendingUp,
  FiUsers
} from 'react-icons/fi';

const About = () => {
  const skills = [
    { name: 'Game Development', icon: FiCode, level: 90 },
    { name: 'Mobile Development', icon: FiSmartphone, level: 95 },
    { name: 'Web Development', icon: FiDatabase, level: 90 },
    { name: 'Management Systems', icon: FiCloud, level: 85 },
    { name: 'Hardware Repair', icon: FiTrendingUp, level: 80 },
    { name: 'Problem Solving', icon: FiUsers, level: 95 },
  ];

  const technologies = {
    mobile: ['Flutter',  'Firebase', 'Play Store',  'Dart'],
    web: ['React', 'Node.js', 'TailwindCSS', 'Next.js', 'JavaScript', 'TypeScript'],
    backend: ['Firebase', 'MongoDB', 'PostgreSQL', 'REST APIs'],
    tools: ['Git', 'VS Code', 'Android Studio', 'Figma', 'Unity', 'Game Development'],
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
    <section id="about" className="py-20 bg-gray-800/50">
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
            className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text mb-4"
          >
            About Me
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-gray-300 max-w-3xl mx-auto"
          >
            Passionate developer with a keen eye for design and a love for creating innovative solutions
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* About Text */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="relative">
              <img
                src="/images/profile-new.jpg"
                alt="Mahdi Assi"
                className="w-full rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-2xl"></div>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Hi, I'm Mahdi Assi!
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Graduate of LIU (Lebanese International University) and founder of Top Coders team. 
                I specialize in Game Development, Web, and Mobile Applications with extensive experience 
                in building advanced management systems and published applications.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Beyond software development, I have strong skills in hardware repair for laptops and PCs. 
                I'm a fast learner with advanced problem-solving abilities and wide expertise across 
                multiple technologies, always ready to tackle new challenges and deliver innovative solutions.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                My passion lies in creating efficient, scalable solutions that make a real difference 
                for businesses and communities. From mobile apps serving local towns to complex 
                management systems for ISPs, I bring dedication and technical excellence to every project.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                <h4 className="text-2xl font-bold text-blue-600 dark:text-blue-400">9+</h4>
                <p className="text-gray-600 dark:text-gray-300">Projects Completed</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                <h4 className="text-2xl font-bold text-green-600 dark:text-green-400">2+</h4>
                <p className="text-gray-600 dark:text-gray-300">Published Apps</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                <h4 className="text-2xl font-bold text-purple-600 dark:text-purple-400">1</h4>
                <p className="text-gray-600 dark:text-gray-300">Team Founded</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                <h4 className="text-2xl font-bold text-red-600 dark:text-red-400">24/7</h4>
                <p className="text-gray-600 dark:text-gray-300">Support Available</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-2xl font-bold text-center mb-12 text-gray-900 dark:text-white"
          >
            Skills & Expertise
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg mr-4">
                    <skill.icon className="text-blue-600 dark:text-blue-400" size={24} />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {skill.name}
                  </h4>
                </div>
                <div className="relative pt-1">
                  <div className="flex mb-2 items-center justify-between">
                    <span className="text-xs font-semibold inline-block text-blue-600 dark:text-blue-400">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200 dark:bg-gray-700">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-blue-500 to-blue-600"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technologies Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3 
            variants={itemVariants}
            className="text-2xl font-bold text-center mb-12 text-gray-900 dark:text-white"
          >
            Technologies I Work With
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(technologies).map(([category, techs]) => (
              <motion.div
                key={category}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg"
              >
                <h4 className="text-lg font-semibold mb-4 capitalize text-gray-900 dark:text-white">
                  {category}
                </h4>
                <div className="space-y-2">
                  {techs.map((tech) => (
                    <span
                      key={tech}
                      className="inline-block bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
