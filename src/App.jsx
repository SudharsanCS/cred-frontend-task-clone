import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Features from './sections/Features';
import Stats from './sections/Stats';
import Security from './sections/Security';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-credBlack text-white relative">
      
      {/* 🚀 THE SCROLL ANCHOR: Invisible target sitting at the very top */}
      <div id="scroll-anchor" className="absolute top-0 left-0 w-full h-20 pointer-events-none" />

      <Navbar />
      <Hero />
      <About />
      <Features />
      <Stats />
      <Security />
      <Footer />
    </div>
  );
}

export default App;