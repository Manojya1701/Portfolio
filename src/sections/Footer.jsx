import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative py-8 border-t border-white/10 bg-background/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">

        <div className="text-center md:text-left">
          <a href="#home" className="text-2xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2 block">
            MANOJYA<span className="text-white">.</span>
          </a>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} PORTFOLIO All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex gap-4 text-slate-400">
            <a href="https://github.com/Manojya1701" className="hover:text-primary transition-colors duration-300">GitHub</a>
            <a href="https://www.linkedin.com/in/manojya1701" className="hover:text-primary transition-colors duration-300">LinkedIn</a>
          </div>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 group"
            aria-label="Back to top"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
