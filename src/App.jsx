import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Certificates from './components/Certificates';
import Skills from './components/Skills';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Handle scroll animations
    const handleScrollAnimations = () => {
      const elements = document.querySelectorAll('.fade-in-up');
      const windowHeight = window.innerHeight;

      elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
          element.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScrollAnimations);
    handleScrollAnimations(); // Initial check

    return () => window.removeEventListener('scroll', handleScrollAnimations);
  }, []);

  return (
    <div className="App">
      <Header />
      <Hero />
      <Certificates />
      <Skills />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
