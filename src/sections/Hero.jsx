import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  
  const { scrollY } = useScroll();
  
  
  const yText = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityText = useTransform(scrollY, [0, 300], [1, 0]);
  
  
  const scaleGlow = useTransform(scrollY, [0, 500], [1, 1.5]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden bg-credBlack">
      
      
      <motion.div 
        style={{ scale: scaleGlow }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-credNeon/15 rounded-full blur-[120px] pointer-events-none" 
      />

     
      <motion.div style={{ y: yText, opacity: opacityText }} className="z-10 flex flex-col items-center">
        
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} 
          className="text-5xl md:text-8xl font-black tracking-tight leading-none mb-6"
        >
          rewards for paying <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white">
            credit card bills.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-2xl font-medium text-gray-400 mb-12 max-w-2xl"
        >
          join 15M+ members who win cashback and rewards every single day.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-black font-bold uppercase tracking-widest text-sm md:text-base px-10 py-5 shadow-pop-black border-2 border-black hover:bg-credNeon hover:text-black transition-colors duration-300"
        >
          Download CRED
        </motion.button>

      </motion.div>
    </section>
  );
};

export default Hero;