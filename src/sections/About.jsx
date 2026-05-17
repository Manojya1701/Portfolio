import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Brain, Wrench } from 'lucide-react';

const SkillCard = ({ title, icon: Icon, skills, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.5, delay }}
    className="glass-card rounded-2xl p-6 group hover:border-primary/50 transition-colors duration-300 relative overflow-hidden"
  >
    {/* Hover Glow Effect */}
    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

    <div className="flex items-center gap-4 mb-4 relative z-10">
      <div className="p-3 rounded-lg bg-white/10 text-primary group-hover:text-white group-hover:bg-primary transition-all duration-300">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-heading font-semibold text-white">{title}</h3>
    </div>

    <ul className="space-y-2 relative z-10">
      {skills.map((skill, idx) => (
        <li key={idx} className="text-slate-400 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
          {skill}
        </li>
      ))}
    </ul>
  </motion.div>
);

const About = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: Code,
      skills: ['React.js', 'CSS', 'HTML']
    },
    {
      title: 'Backend',
      icon: Database,
      skills: ['Node.js', 'Express', 'MongoDB']
    },
    {
      title: 'Languages',
      icon: Brain,
      skills: ['C++', 'Python', 'JavaScript']
    },
    {
      title: 'Tools & Tech',
      icon: Wrench,
      skills: ['Git & GitHub', 'JWT', 'Twilio API']
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col gap-16 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-4xl space-y-6 text-center"
          >
            <div className="glass-card p-8 md:p-12 rounded-3xl">
              <h3 className="text-2xl font-heading font-semibold text-white mb-4">Who am I?</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                I am a passionate Computer Science undergraduate with a strong foundation in software engineering and web development. I love building scalable applications that solve real-world problems.
              </p>

              <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-8 md:gap-12 mt-8">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 text-xl">🎓</div>
                  <div>
                    <h4 className="text-white font-medium">Btech in Computer Science and Engineering</h4>
                    <p className="text-sm text-slate-500 mt-1">Vignan's Institute Of Information Technology<br/>2023-2027</p>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0 text-xl">💡</div>
                  <div>
                    <h4 className="text-white font-medium">Interests</h4>
                    <p className="text-sm text-slate-500 mt-1">Open Source, Advanced Web Development,<br/>Machine Learning</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {skillCategories.map((category, index) => (
              <SkillCard
                key={index}
                title={category.title}
                icon={category.icon}
                skills={category.skills}
                delay={index * 0.1}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
