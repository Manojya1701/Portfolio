import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const ExperienceItem = ({ experience, index }) => {
  const isEven = index % 2 === 0;

  return (
    <div className={`relative flex flex-col md:flex-row items-center justify-between w-full mb-12 ${isEven ? 'md:flex-row-reverse' : ''}`}>

      {/* Timeline Dot */}
      <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-background border-4 border-secondary z-10 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-secondary"></div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`w-full md:w-[45%] ${isEven ? 'text-left md:text-left' : 'text-left md:text-right'} mt-8 md:mt-0 px-4 md:px-0`}
      >
        <div className="glass-card p-6 rounded-2xl group hover:border-secondary/50 transition-colors duration-300 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>

          <div className="relative z-10">
            <span className="inline-block py-1 px-3 rounded-md bg-secondary/10 text-secondary text-xs font-semibold mb-3">
              {experience.duration}
            </span>
            <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-secondary transition-colors duration-300">
              {experience.role}
            </h3>
            <h4 className="text-lg font-medium text-slate-300 mb-4">
              {experience.company}
            </h4>
            <p className="text-slate-400 text-sm mb-4">
              {experience.description}
            </p>

            <ul className={`space-y-2 text-sm text-slate-400 ${isEven ? '' : 'md:flex md:flex-col md:items-end'}`}>
              {experience.achievements.map((ach, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className={`text-secondary mt-1 ${isEven ? '' : 'md:hidden'}`}>•</span>
                  <span>{ach}</span>
                  <span className={`text-secondary mt-1 hidden ${isEven ? '' : 'md:inline-block'}`}>•</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Experience = () => {
  const experiences = [
    {
      role: 'Virtual Intern',
      company: 'Infosys Springboard',
      duration: 'Feb 2026 - Mar 2026',
      description: 'Worked on developing a web-based Kanban task management application while gaining hands-on experience in modern full-stack web development practices.',
      achievements: [
        'Contributed to frontend component development and application workflow implementation.',
        'Explored component-based architecture and collaborative full-stack development methodologies.',
      ]
    },
    {
      role: 'Machine Learning Intern',
      company: 'Edunet Foundation',
      duration: 'Jun 2025 - Jul 2025',
      description: 'Worked on a water quality prediction project using machine learning techniques to analyze water quality datasets and support contamination risk detection.',
      achievements: [
        'Built a basic machine learning model to forecast pollutant levels and generate predictive insights.',
        'Developed an interactive Streamlit dashboard for real-time predictions and data visualization.',
      ]
    },
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="w-16 h-16 mx-auto bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-6 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
            <Briefcase size={32} />
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary text-glow-purple">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary/50 via-primary/50 to-transparent -translate-x-1/2 z-0 hidden md:block"></div>
          {/* Mobile Vertical Line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary/50 via-primary/50 to-transparent z-0 md:hidden"></div>

          <div className="flex flex-col">
            {experiences.map((exp, index) => (
              <ExperienceItem key={index} experience={exp} index={index} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
