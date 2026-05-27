import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Features from './sections/Features';
import Stats from './sections/Stats';
import Security from './sections/Security';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-credBlack text-white">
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