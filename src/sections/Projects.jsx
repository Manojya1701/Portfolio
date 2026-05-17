import React from 'react';
import { motion } from 'framer-motion';
import { Code2 as Github, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay }}
    className="glass-card rounded-2xl overflow-hidden group"
  >
    {/* Image Placeholder */}
    <div className="relative h-48 sm:h-64 bg-slate-800 overflow-hidden">
      <img src="/blood-cells.png" alt="RedThread project" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-10">
        <a
          href={project.github}
          className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors duration-300"
          aria-label="GitHub Repository"
        >
          <Github size={20} />
        </a>
      </div>
    </div>

    {/* Content */}
    <div className="p-6">
      <h3 className="text-xl font-heading font-semibold text-white mb-2 group-hover:text-primary transition-colors duration-300">
        {project.title}
      </h3>
      <p className="text-slate-400 text-sm mb-4 line-clamp-3">
        {project.description}
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag, idx) => (
          <span
            key={idx}
            className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/5 border border-white/10 text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  // Generate 6 placeholder projects
  const projectsData = Array.from({ length: 1 }).map((_, i) => ({
    title: `RedThread `,
    description: `RedThread is a MERN-based blood donation platform designed to connect donors and hospitals through real-time emergency request handling, secure authentication, and automated communication systems`,
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Twilio API'],
    github: 'https://github.com/RedThread-Axion',
  }));

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary text-glow">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className={`grid gap-8 ${projectsData.length === 1 ? 'max-w-md mx-auto' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
          {projectsData.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              delay={index * 0.1}
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://github.com/Manojya1701"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-300 hover:text-primary transition-colors duration-300 font-medium"
          >
            View more on GitHub <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
