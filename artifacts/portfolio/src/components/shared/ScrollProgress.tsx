import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const smoothProgress = useSpring(progress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) setProgress(scrollTop / docHeight);
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-0.5 z-[2000] origin-left pointer-events-none"
      style={{
        scaleX: smoothProgress,
        background: 'linear-gradient(90deg, #f97316, #eab308)',
        boxShadow: '0 0 8px rgba(249,115,22,0.6)',
      }}
    />
  );
}
