import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // 1. Create the observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        // If the anchor is NOT intersecting (visible) on the screen, 
        // it means we scrolled down past it. Turn on the frosted glass!
        setScrolled(!entry.isIntersecting);
      },
      { 
        root: null, // Watches the whole browser viewport
        threshold: 0 // Triggers the exact pixel the anchor leaves the screen
      }
    );

    // 2. Tell the observer to watch our specific anchor
    const anchor = document.getElementById('scroll-anchor');
    if (anchor) {
      observer.observe(anchor);
    }

    // 3. Cleanup function to stop watching if the component is removed
    return () => {
      if (anchor) observer.unobserve(anchor);
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-credBlack/80 backdrop-blur-md py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        <div className="text-2xl font-black tracking-tighter text-white cursor-pointer hover:scale-105 transition-transform">
          CRED
        </div>

        <div className="hidden md:flex gap-8 text-sm font-bold text-gray-300">
          <a href="#score" className="hover:text-credNeon transition-colors duration-300">credit score check</a>
          <a href="#pay" className="hover:text-credNeon transition-colors duration-300">CRED pay</a>
        </div>

      </div>
    </motion.nav>
  );
};

export default Navbar;