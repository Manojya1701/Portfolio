import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, Code, Zap } from 'lucide-react';

const AchievementCard = ({ title, description, icon: Icon, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="glass-card p-6 rounded-2xl group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden"
  >
    <div className="absolute -right-4 -top-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl group-hover:bg-accent/20 transition-colors duration-300"></div>

    <div className="flex items-start gap-4 relative z-10">
      <div className="p-3 rounded-xl bg-white/5 text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
        <Icon size={24} />
      </div>
      <div>
        <h3 className="text-lg font-heading font-semibold text-white mb-2">{title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
      </div>
    </div>
  </motion.div>
);

const Achievements = () => {
  const achievementsList = [
    {
      title: '2STAR Coder',
      description: 'CodeChef',
      icon: Award
    },
    {
      title: 'Hackathon Finalist',
      description: 'Finalist at Hacksagon26 Conducted by ABV-IIITM-Gwalior for building RedThread Application.',
      icon: Zap
    },
    {
      title: 'Top 15% on LeetCode',
      description: 'Consistently solved 375+ problems and ranked in the top 15% globally.',
      icon: Code
    },
    {
      title: 'Award',
      description: 'Academic Excellence Award',
      icon: Star
    }
  ];

  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Awards & <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary text-glow">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievementsList.map((ach, index) => (
            <AchievementCard
              key={index}
              title={ach.title}
              description={ach.description}
              icon={ach.icon}
              delay={index * 0.1}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
