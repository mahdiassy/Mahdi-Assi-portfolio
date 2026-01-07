import React, { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  useEffect(() => {
    // Always enable dark mode
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <Router>
      <div className="min-h-screen dark">
        <div className="bg-gray-900 text-white">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Projects />
            <Services />
            <Contact />
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      </div>
    </Router>
  );
}

export default App;
