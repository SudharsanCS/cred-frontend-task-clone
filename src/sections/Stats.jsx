import { motion } from 'framer-motion';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa'; // Importing the stars!

const Stats = () => {
  return (
    <section className="py-32 px-6 bg-white text-black relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-6xl md:text-8xl font-black uppercase leading-[0.9] tracking-tighter mb-8">
            trust your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-800">
              experience.
            </span>
          </h2>
          <p className="text-xl font-bold text-gray-700 max-w-md leading-relaxed">
            the numbers speak for themselves. join over 15 million members who trust CRED to manage their finances, pay bills, and earn rewards securely.
          </p>
        </motion.div>

        
        <div className="flex flex-col sm:flex-row gap-8">
          
          
          <motion.div
             initial={{ opacity: 0, y: 50 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-50px" }}
             transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
             className="bg-credBlack text-white p-10 border-4 border-black shadow-pop-black w-full transform transition-transform hover:-translate-y-2"
          >
            
            <div className="flex gap-2 text-credNeon text-2xl mb-4">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStarHalfAlt />
            </div>
            
            <div className="text-6xl font-black mb-2 flex items-baseline gap-2">
              4.8 <span className="text-3xl text-gray-500 font-bold">/5</span>
            </div>
            <p className="text-credNeon font-bold uppercase tracking-widest text-sm mb-6">App Store</p>
            <div className="w-8 h-1 bg-credNeon mb-6"></div>
            <p className="text-gray-400 text-sm font-medium">ranked #1 in finance across the app store</p>
          </motion.div>

          
          <motion.div
             initial={{ opacity: 0, y: 50 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-50px" }}
             transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
             className="bg-white text-black p-10 border-4 border-black shadow-pop-black w-full transform transition-transform hover:-translate-y-2"
          >
             
             <div className="flex gap-2 text-black text-2xl mb-4">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStarHalfAlt />
            </div>

             <div className="text-6xl font-black mb-2 flex items-baseline gap-2">
              4.7 <span className="text-3xl text-gray-400 font-bold">/5</span>
            </div>
            <p className="font-black uppercase tracking-widest text-sm mb-6">Play Store</p>
            <div className="w-8 h-1 bg-black mb-6"></div>
            <p className="text-gray-600 text-sm font-medium">editor's choice award winner</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Stats;