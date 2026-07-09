import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';

const About = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <section className="py-40 px-6 bg-credBlack flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        <motion.h2 
          initial={{ opacity: 0, y: 100 }}
          
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-black mb-10 leading-tight tracking-tighter"
        >
          feel special <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-700">
            more often.
          </span>
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-2xl md:text-4xl font-bold text-gray-200 mb-12 leading-relaxed"
        >
          exclusive rewards for paying your bills
        </motion.h3>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          onMouseMove={handleMouseMove}
          className="relative max-w-4xl mx-auto group cursor-default"
        >
          {/* 🚀 UPGRADED: Larger text size (3xl) and refined line height */}
          <p className="text-2xl md:text-3xl font-medium text-gray-800 leading-relaxed">
            every time you pay your credit card bills on CRED, you receive CRED coins. you can use these to win exclusive rewards or get special access to curated products and experiences. on CRED, good financial behavior is rewarded.
          </p>

          {/* 🚀 UPGRADED: Matches larger text size, spotlight radius increased to 250px */}
          <motion.p
            className="absolute inset-0 text-2xl md:text-3xl font-medium text-gray-200 leading-relaxed pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              WebkitMaskImage: useMotionTemplate`radial-gradient(250px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`,
              maskImage: useMotionTemplate`radial-gradient(250px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`
            }}
          >
            every time you pay your credit card bills on CRED, you receive CRED coins. you can use these to win exclusive rewards or get special access to curated products and experiences. on CRED, good financial behavior is rewarded.
          </motion.p>
        </motion.div>

      </div>
    </section>
  );
};

export default About;