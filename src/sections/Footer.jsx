// 🚀 UPGRADED: Pulling from fa6 to get the brand new X logo
import { FaXTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="bg-credBlack pt-24 pb-10 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16 md:gap-8">
        
        {/* Left Side: Brand & Copyright */}
        <div className="md:w-1/3">
          <h2 className="text-3xl font-black tracking-tighter text-white mb-6">CRED</h2>
          <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8">
            complete your payments, manage your credit score, and earn massive rewards. welcome to the 1% club.
          </p>
          <div className="flex gap-6 text-gray-400 text-xl">
            {/* Swapped to FaXTwitter */}
            <a href="#" className="hover:text-credNeon transition-colors"><FaXTwitter /></a>
            <a href="#" className="hover:text-credNeon transition-colors"><FaInstagram /></a>
            <a href="#" className="hover:text-credNeon transition-colors"><FaLinkedin /></a>
            <a href="#" className="hover:text-credNeon transition-colors"><FaYoutube /></a>
          </div>
        </div>

        {/* Right Side: Links Grid */}
        <div className="md:w-2/3 flex flex-wrap gap-16 justify-between md:justify-end">
        
          
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Company</h4>
            <a href="#" className="text-gray-400 font-medium hover:text-white transition-colors">About</a>
            <a href="#" className="text-gray-400 font-medium hover:text-white transition-colors">Careers</a>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Legal</h4>
            <a href="#" className="text-gray-400 font-medium hover:text-white transition-colors">Terms & Conditions</a>
            <a href="#" className="text-gray-400 font-medium hover:text-white transition-colors">Privacy Policy</a>
          </div>

        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm font-medium">
        <p>copyright © 2026 CRED clone. all rights reserved.</p>
        <p>built with react & tailwind css</p>
      </div>
    </footer>
  );
};

export default Footer;