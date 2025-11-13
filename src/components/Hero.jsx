import React, { useState, useEffect } from 'react';
import { contactAPI, certificatesAPI } from '../services/api';

const Hero = () => {
  const [viewCount, setViewCount] = useState(1234);
  const [certificateCount, setCertificateCount] = useState(0);

  useEffect(() => {
    // Fetch and increment view count
    const updateViewCount = async () => {
      try {
        const hasVisited = sessionStorage.getItem('hasVisited');
        
        if (!hasVisited) {
          const data = await contactAPI.incrementView();
          setViewCount(data.count);
          sessionStorage.setItem('hasVisited', 'true');
        } else {
          const data = await contactAPI.getViews();
          setViewCount(data.count);
        }
      } catch (error) {
        console.error('Error updating view count:', error);
      }
    };

    // Fetch certificate count
    const fetchCertificateCount = async () => {
      try {
        const certificates = await certificatesAPI.getAll();
        setCertificateCount(certificates.length);
      } catch (error) {
        console.error('Error fetching certificate count:', error);
      }
    };

    updateViewCount();
    fetchCertificateCount();

    // Set up an interval to check for certificate updates every 5 seconds
    const interval = setInterval(fetchCertificateCount, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleDownloadResume = (e) => {
    e.preventDefault();
    const fileId = '1KR8i5Xpnx2nS_0lkKnhgGd4KmNKQfXr8';
    const previewLink = `https://drive.google.com/file/d/${fileId}/preview`;
    const directDownloadLink = `https://drive.google.com/uc?export=download&id=${fileId}`;
    
    window.open(previewLink, '_blank');
    
    setTimeout(() => {
      const downloadLink = document.createElement('a');
      downloadLink.href = directDownloadLink;
      downloadLink.download = 'Tapan_Kumar_Mandal_Resume.pdf';
      downloadLink.click();
    }, 1000);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-4 bg-gradient-hero overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent animate-fadeInUp">
          Tapan Kumar Mandal
        </h1>
        
        <p className="text-xl md:text-2xl text-purple-200 mb-4 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          MCA Student from Odisha
        </p>
        
        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          Passionate about technology and innovation. Pursuing Master of Computer Applications 
          with a focus on web development, problem-solving, and creating meaningful digital experiences.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 max-w-2xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-pink-400">{certificateCount}</div>
            <div className="text-sm text-white/80">Certificates</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-pink-400">8+</div>
            <div className="text-sm text-white/80">Skills</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-pink-400">2+</div>
            <div className="text-sm text-white/80">Years Learning</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-pink-400">5+</div>
            <div className="text-sm text-white/80">Projects</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
          <a href="#contact" className="btn btn-primary">
            Get In Touch
          </a>
          <button onClick={handleDownloadResume} className="btn btn-secondary">
            📄 Download Resume
          </button>
        </div>
      </div>

      {/* View Counter */}
      <div className="fixed bottom-8 right-8 bg-dark-800/90 backdrop-blur-md px-4 py-3 rounded-full shadow-xl border border-purple-500/30 z-50">
        <div className="text-xs text-gray-400">Profile Views</div>
        <div className="text-xl font-bold text-primary-400">{viewCount.toLocaleString()}</div>
      </div>
    </section>
  );
};

export default Hero;
