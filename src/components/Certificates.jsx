import React, { useState, useEffect } from 'react';
import { certificatesAPI } from '../services/api';

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  // Backend URL - Change to your Render backend
  const BACKEND_URL = 'https://back2-jnqv.onrender.com';

  useEffect(() => {
    loadCertificates();
  }, []);

  const loadCertificates = async () => {
    try {
      setLoading(true);
      const data = await certificatesAPI.getAll();
      setCertificates(data);
    } catch (error) {
      console.error('Error loading certificates:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCertificates = selectedCategory === 'all'
    ? certificates
    : certificates.filter(cert => cert.category === selectedCategory);

  const getCategoryIcon = (category) => {
    const icons = {
      education: '🎓',
      course: '📚',
      project: '💼',
      internship: '🏢'
    };
    return icons[category] || '📄';
  };

  const getCategoryColor = (category) => {
    const colors = {
      education: 'from-blue-500 to-blue-600',
      course: 'from-green-500 to-green-600',
      project: 'from-purple-500 to-purple-600',
      internship: 'from-orange-500 to-orange-600'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  const renderProjectCard = (cert) => (
    <div
      key={cert.id}
      className="group relative bg-gradient-to-br from-purple-900/90 to-indigo-900/90 rounded-2xl p-6 border-2 border-purple-500/30 hover:border-purple-400 transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-purple-500/60 overflow-hidden"
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* "LIVE PROJECT" Badge */}
      <div className="absolute top-4 right-4 z-10">
        <span className="inline-flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
          <span className="w-2 h-2 bg-white rounded-full"></span>
          LIVE
        </span>
      </div>

      {/* Category Badge */}
      <div className="flex items-center justify-between mb-4 relative z-10">
        <span className={`inline-flex items-center gap-2 bg-gradient-to-r ${getCategoryColor(cert.category)} text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg`}>
          <span className="text-lg">{getCategoryIcon(cert.category)}</span>
          {cert.category.charAt(0).toUpperCase() + cert.category.slice(1)}
        </span>
      </div>

      {/* Project Icon */}
      <div className="flex justify-center mb-4 relative z-10">
        <div className="w-24 h-24 bg-gradient-to-br from-purple-500/30 to-indigo-600/30 rounded-2xl flex items-center justify-center text-5xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl">
          🚀
        </div>
      </div>

      {/* Project Info */}
      <div className="relative z-10">
        <h3 className="text-xl font-bold mb-3 text-white text-center group-hover:text-purple-300 transition-colors duration-300 line-clamp-2 min-h-[3.5rem]">
          {cert.name}
        </h3>

        {/* Date */}
        <div className="flex items-center justify-center gap-2 text-purple-200 text-sm mb-4">
          <span>📅</span>
          <span>{new Date(cert.upload_date).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
          })}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          {/* Live Demo Button */}
          {cert.project_url && (
            <a
              href={cert.project_url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:from-purple-600 hover:via-pink-600 hover:to-red-600 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-pink-500/60 hover:-translate-y-1 text-center flex items-center justify-center gap-2 group/btn"
            >
              <span className="text-xl group-hover/btn:scale-125 transition-transform">🌐</span>
              <span>View Live Project</span>
              <span className="text-sm opacity-75">→</span>
            </a>
          )}

          {/* View & Download Buttons */}
          <div className="flex gap-2">
            <a
              href={`${BACKEND_URL}${cert.filepath}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white font-semibold py-2.5 px-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/50 hover:-translate-y-0.5 text-center flex items-center justify-center gap-1.5 text-sm"
            >
              <span>📄</span>
              <span>Details</span>
            </a>
            <a
              href={`${BACKEND_URL}${cert.filepath}`}
              download
              className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-semibold py-2.5 px-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-gray-500/50 hover:-translate-y-0.5 text-center flex items-center justify-center gap-1.5 text-sm"
            >
              <span>⬇️</span>
              <span>Download</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRegularCard = (cert) => (
    <div
      key={cert.id}
      className="group relative bg-gradient-to-br from-dark-800 to-dark-900 rounded-2xl p-6 border-2 border-transparent hover:border-pink-500 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-pink-500/50"
    >
      {/* Animated Border Glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>

      {/* Category Badge */}
      <div className="flex items-center justify-between mb-4">
        <span className={`inline-flex items-center gap-2 bg-gradient-to-r ${getCategoryColor(cert.category)} text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg`}>
          <span className="text-lg">{getCategoryIcon(cert.category)}</span>
          {cert.category.charAt(0).toUpperCase() + cert.category.slice(1)}
        </span>
      </div>

      {/* Certificate Icon */}
      <div className="flex justify-center mb-4">
        <div className="w-20 h-20 bg-gradient-to-br from-pink-500/20 to-purple-600/20 rounded-full flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
          📜
        </div>
      </div>

      {/* Certificate Info */}
      <div className="relative z-10">
        <h3 className="text-xl font-bold mb-3 text-white text-center group-hover:text-pink-400 transition-colors duration-300 line-clamp-2 min-h-[3.5rem]">
          {cert.name}
        </h3>

        {/* Date */}
        <div className="flex items-center justify-center gap-2 text-gray-400 text-sm mb-4">
          <span>📅</span>
          <span>{new Date(cert.upload_date).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
          })}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <a
            href={`${BACKEND_URL}${cert.filepath}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/50 hover:-translate-y-1 text-center flex items-center justify-center gap-2"
          >
            <span>👁️</span>
            <span>View</span>
          </a>
          <a
            href={`${BACKEND_URL}${cert.filepath}`}
            download
            className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 hover:-translate-y-1 text-center flex items-center justify-center gap-2"
          >
            <span>⬇️</span>
            <span>Download</span>
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <section id="certificates" className="section py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Certificates & Projects</h2>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['all', 'education', 'course', 'project', 'internship'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/50 scale-105'
                  : 'bg-dark-800 text-gray-300 border-2 border-purple-600/50 hover:border-purple-600 hover:bg-purple-600/20 hover:text-white hover:scale-105'
              }`}
            >
              {cat !== 'all' && <span className="text-xl">{getCategoryIcon(cat)}</span>}
              <span>{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-500"></div>
          </div>
        )}

        {/* Certificates Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCertificates.map((cert) => 
              cert.category === 'project' ? renderProjectCard(cert) : renderRegularCard(cert)
            )}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredCertificates.length === 0 && (
          <div className="text-center py-20">
            <div className="text-8xl mb-6 opacity-50">📭</div>
            <p className="text-2xl text-gray-400 font-semibold mb-2">No certificates found</p>
            <p className="text-gray-500">Try selecting a different category</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certificates;
