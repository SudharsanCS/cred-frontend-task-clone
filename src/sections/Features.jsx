import { motion } from 'framer-motion';
import { FiCreditCard, FiAward, FiTrendingUp } from 'react-icons/fi';

const Features = () => {
  const cards = [
    {
      icon: <FiCreditCard className="text-3xl text-credNeon" />,
      title: "clear card bills",
      desc: "pay your credit card bills instantly and securely. receive timely reminders so you never hit a late fee again.",
    },
    {
      icon: <FiAward className="text-3xl text-white" />,
      title: "claim rewards",
      desc: "earn CRED coins every time you pay a bill. redeem them for massive discounts on your favorite premium brands.",
    },
    {
      icon: <FiTrendingUp className="text-3xl text-credNeon" />,
      title: "track credit score",
      desc: "keep a close eye on your financial health with free, regular credit score updates and deep analytical insights.",
    }
  ];

  return (
    <section className="py-32 px-6 bg-credBlack relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-20 text-left">
          <p className="text-credNeon font-bold tracking-widest uppercase text-xs mb-3">// benefits of exclusive membership</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase">
            built for the <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white">
              top 1%.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              
              transition={{ 
                type: "spring", 
                stiffness: 70, 
                damping: 15, 
                delay: index * 0.15 
              }}
              
              whileHover={{ 
                y: -15, 
                scale: 1.03,
                borderColor: "#3eed9c", 
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              
              className="bg-credGray p-8 border-2 border-white/10 relative shadow-pop-black flex flex-col justify-between group min-h-[320px] cursor-pointer"
            >
              <div>
               
                <div className="mb-8 p-3 bg-credBlack w-fit border border-white/10 group-hover:border-credNeon/40 transition-colors duration-300">
                  {card.icon}
                </div>
                
                
                <h3 className="text-2xl font-black uppercase tracking-tight mb-4 group-hover:text-credNeon transition-colors duration-300">
                  {card.title}
                </h3>
                
                
                <p className="text-gray-400 font-medium text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>

              
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-credNeon transition-all duration-300 group-hover:w-full" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;