import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-gradient-to-r from-dark-900 to-dark-800 shadow-2xl py-2' : 'bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 py-4'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="text-2xl font-bold text-white hover:text-primary-300 transition-colors"
          >
            Tapan Kumar Mandal
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center space-x-8">
            <li>
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, '#home')}
                className="text-white hover:text-primary-300 transition-colors relative group"
              >
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a
                href="#certificates"
                onClick={(e) => handleNavClick(e, '#certificates')}
                className="text-white hover:text-primary-300 transition-colors relative group"
              >
                Certificates
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a
                href="#skills"
                onClick={(e) => handleNavClick(e, '#skills')}
                className="text-white hover:text-primary-300 transition-colors relative group"
              >
                Skills
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a
                href="#reviews"
                onClick={(e) => handleNavClick(e, '#reviews')}
                className="text-white hover:text-primary-300 transition-colors relative group"
              >
                Reviews
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="text-white hover:text-primary-300 transition-colors relative group"
              >
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
          </ul>

          {/* Hire Me Button */}
          <a
            href="https://wa.me/919938521979"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            💬 Hire Me
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col space-y-1.5 p-2"
          >
            <span className={`block w-6 h-0.5 bg-white transition-transform ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-opacity ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="block text-white hover:text-primary-300 py-2">Home</a>
            <a href="#certificates" onClick={(e) => handleNavClick(e, '#certificates')} className="block text-white hover:text-primary-300 py-2">Certificates</a>
            <a href="#skills" onClick={(e) => handleNavClick(e, '#skills')} className="block text-white hover:text-primary-300 py-2">Skills</a>
            <a href="#reviews" onClick={(e) => handleNavClick(e, '#reviews')} className="block text-white hover:text-primary-300 py-2">Reviews</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="block text-white hover:text-primary-300 py-2">Contact</a>
            <a href="https://wa.me/919938521979" target="_blank" rel="noopener noreferrer" className="block bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-2 rounded-full text-center font-semibold">
              💬 Hire Me
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
