import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCreditCard, FiAward, FiTrendingUp, FiX } from 'react-icons/fi';

const Features = () => {
  // 🚀 State to track which card is currently clicked and open
  const [activeCard, setActiveCard] = useState(null);

  const cards = [
    {
      id: "bill-pay",
      icon: <FiCreditCard className="text-3xl text-credNeon" />,
      title: "clear card bills",
      desc: "pay your credit card bills instantly and securely. receive timely reminders so you never hit a late fee again.",
      extendedDesc: "CRED’s bill payment engine uses advanced multi-layer clearing networks to ensure your bank receives payments instantly. Our system analyzes your statement deadlines, optimizes cash flow suggestions, and eliminates human error entirely."
    },
    {
      id: "rewards",
      icon: <FiAward className="text-3xl text-white" />,
      title: "claim rewards",
      desc: "earn CRED coins every time you pay a bill. redeem them for massive discounts on your favorite premium brands.",
      extendedDesc: "Unlock access to the curated CRED store. Use your coins to claim full products, premium cash-back milestones, and flights, or participate in premium jackpots. No trick points, just real-world value for financial discipline."
    },
    {
      id: "credit-score",
      icon: <FiTrendingUp className="text-3xl text-credNeon" />,
      title: "track credit score",
      desc: "keep a close eye on your financial health with free, regular credit score updates and deep analytical insights.",
      extendedDesc: "We continuously scan official credit bureaus (CRIF, Experian) to give you micro-insights into what is moving your score. Track your loan-to-credit utilization ratios and historical payment health through a modern analytical dashboard."
    }
  ];

  return (
    <section className="py-32 px-6 bg-credBlack relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="mb-20 text-left">
          <p className="text-credNeon font-bold tracking-widest uppercase text-xs mb-3">// click a card to unlock insights</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase">
            built for the <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-500 to-white">
              top 1%.
            </span>
          </h2>
        </div>

        {/* Standard Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              layoutId={`card-${card.id}`} // 🚀 Matches the layoutId of the modal
              onClick={() => setActiveCard(card)}
              whileHover={{ 
                y: -12, 
                scale: 1.02,
                borderColor: "#3eed9c",
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              className="bg-credGray p-8 border-2 border-white/10 relative shadow-pop-black flex flex-col justify-between group min-h-[320px] cursor-pointer"
            >
              <div>
                <motion.div 
                  layoutId={`icon-box-${card.id}`}
                  className="mb-8 p-3 bg-credBlack w-fit border border-white/10 group-hover:border-credNeon/40 transition-colors duration-300"
                >
                  {card.icon}
                </motion.div>
                
                <motion.h3 
                  layoutId={`title-${card.id}`}
                  className="text-2xl font-black uppercase tracking-tight mb-4 group-hover:text-credNeon transition-colors duration-300 text-white"
                >
                  {card.title}
                </motion.h3>
                
                <motion.p 
                  layoutId={`desc-${card.id}`}
                  className="text-gray-400 font-medium text-sm leading-relaxed"
                >
                  {card.desc}
                </motion.p>
              </div>

              <div className="absolute bottom-0 left-0 w-0 h-1 bg-credNeon transition-all duration-300 group-hover:w-full" />
            </motion.div>
          ))}
        </div>

        {/* 🚀 THE EXPANDABLE MODAL INTERACTION */}
        <AnimatePresence>
          {activeCard && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              
              {/* Dark Overlay Background */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveCard(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />

              {/* The Expanded NeoPOP Modal */}
              <motion.div
                layoutId={`card-${activeCard.id}`} // 🚀 Connects directly to the grid item
                className="bg-credGray border-4 border-credNeon w-full max-w-2xl p-10 relative shadow-pop-black z-10 flex flex-col justify-between"
              >
                {/* Close Button */}
                <button 
                  onClick={() => setActiveCard(null)}
                  className="absolute top-6 right-6 text-2xl text-gray-400 hover:text-white transition-colors"
                >
                  <FiX />
                </button>

                <div>
                  {/* Expanded Content with matching LayoutIds */}
                  <motion.div 
                    layoutId={`icon-box-${activeCard.id}`}
                    className="p-4 bg-credBlack w-fit border border-white/10 mb-8"
                  >
                    {activeCard.icon}
                  </motion.div>

                  <motion.h3 
                    layoutId={`title-${activeCard.id}`}
                    className="text-4xl font-black uppercase tracking-tight text-white mb-4"
                  >
                    {activeCard.title}
                  </motion.h3>

                  <motion.p 
                    layoutId={`desc-${activeCard.id}`}
                    className="text-gray-300 font-bold mb-6 text-lg"
                  >
                    {activeCard.desc}
                  </motion.p>

                  {/* New premium details that fade into view */}
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 font-medium leading-relaxed"
                  >
                    {activeCard.extendedDesc}
                  </motion.p>
                </div>

                {/* Bottom decorative NeoPOP border */}
                <div className = "w-full h-2 bg-credNeon mt-10 -mx-10 w-[calc(100%+80px)]" />
              </motion.div>

            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Features;