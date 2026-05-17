import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const MouseGlow = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', updateMousePosition);
    
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-[40vw] h-[40vw] rounded-full pointer-events-none z-0 opacity-20 blur-[100px]"
      style={{
        background: 'radial-gradient(circle, rgba(14,165,233,0.8) 0%, rgba(168,85,247,0) 70%)',
      }}
      animate={{
        x: mousePosition.x - window.innerWidth * 0.2,
        y: mousePosition.y - window.innerWidth * 0.2,
      }}
      transition={{ type: 'tween', ease: 'backOut', duration: 0.5 }}
    />
  );
};

export default MouseGlow;
