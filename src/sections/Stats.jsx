import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Code2, GitMerge, GraduationCap, Medal, Briefcase } from 'lucide-react';

const StatCard = ({ icon: Icon, value, label, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center group hover:-translate-y-2 transition-transform duration-300"
  >
    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-4 text-accent group-hover:text-white group-hover:bg-accent group-hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all duration-300">
      <Icon size={28} />
    </div>
    <h3 className="text-3xl font-heading font-bold text-white mb-2">{value}</h3>
    <p className="text-slate-400 text-sm">{label}</p>
  </motion.div>
);

const Stats = () => {
  const statsData = [
    { icon: Code2, value: '375+', label: 'LeetCode Problems' },
    { icon: Trophy, value: '1600+', label: 'Contest Rating' },
    { icon: GitMerge, value: '15+', label: 'GitHub Repositories' },
    { icon: GraduationCap, value: '9.43', label: 'CGPA' },
    { icon: Medal, value: '2', label: 'Hackathons Finalist' },
    { icon: Briefcase, value: '2', label: 'Internships' },
  ];

  return (
    <section id="stats" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {statsData.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
