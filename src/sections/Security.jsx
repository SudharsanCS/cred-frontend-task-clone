import { motion } from 'framer-motion';
import { FiShield, FiLock, FiCheckCircle } from 'react-icons/fi';

const Security = () => {
  return (
    <section className="py-32 px-6 bg-credBlack relative overflow-hidden">
      
      
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-credNeon/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 z-10 relative">
        
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:w-1/2 text-left"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-8">
            security first. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-700">
              and second.
            </span>
          </h2>
          <p className="text-lg md:text-xl font-medium text-gray-400 mb-8 leading-relaxed">
            what’s yours remains only yours. there’s no room for mistakes because we didn’t leave any. highly encrypted and meticulously designed to protect your data.
          </p>
          
          <div className="flex items-center gap-4 text-white font-bold text-lg">
            <FiCheckCircle className="text-credNeon text-2xl" />
            <p>100% data encryption</p>
          </div>
        </motion.div>

       
        <div className="lg:w-1/2 relative h-[400px] w-full flex justify-center items-center">
          
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="absolute z-20 bg-credGray border-2 border-white/20 p-8 shadow-pop-black flex flex-col items-center justify-center w-64 h-64"
          >
            <FiShield className="text-7xl text-white mb-4" />
            <h3 className="text-xl font-black uppercase text-center">Bank-Grade<br/>Security</h3>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white" />
          </motion.div>

          
          <motion.div
            initial={{ opacity: 0, x: 100, y: -50 }}
            whileInView={{ opacity: 1, x: 60, y: -40 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute z-10 bg-credBlack border-2 border-credNeon/30 p-6 shadow-pop-neon flex flex-col items-center justify-center w-48 h-48 opacity-90"
          >
            <FiLock className="text-5xl text-credNeon mb-3" />
            <h3 className="text-sm font-bold uppercase text-credNeon text-center tracking-widest">PCI DSS<br/>Compliant</h3>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Security;