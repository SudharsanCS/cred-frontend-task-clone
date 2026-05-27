import { motion } from 'framer-motion';

const About = () => {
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
        
       
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-lg md:text-xl font-medium text-gray-400 max-w-3xl mx-auto leading-loose"
        >
          every time you pay your credit card bills on CRED, you receive CRED coins. you can use these to win exclusive rewards or get special access to curated products and experiences. on CRED, good financial behavior is rewarded.
        </motion.p>

      </div>
    </section>
  );
};

export default About;