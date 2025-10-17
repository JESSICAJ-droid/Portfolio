import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    window.addEventListener('mousemove', updateMousePosition);
    
    // Add event listeners to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, [role="button"], .cursor-pointer, input, textarea');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Robot Cursor */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isHovering ? 1.2 : 1,
        }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.08 }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="12" width="16" height="12" rx="4" fill="#111" stroke="#22c55e" strokeWidth="2" />
          <rect x="12" y="8" width="8" height="8" rx="4" fill="#111" stroke="#22c55e" strokeWidth="2" />
          <circle cx="14" cy="12" r="1.5" fill="#22c55e" />
          <circle cx="18" cy="12" r="1.5" fill="#22c55e" />
          <rect x="10" y="24" width="3" height="4" rx="1.5" fill="#22c55e" />
          <rect x="19" y="24" width="3" height="4" rx="1.5" fill="#22c55e" />
          <rect x="7" y="16" width="2" height="6" rx="1" fill="#22c55e" />
          <rect x="23" y="16" width="2" height="6" rx="1" fill="#22c55e" />
        </svg>
      </motion.div>
    </>
  );
};

export default CustomCursor;
