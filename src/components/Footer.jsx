import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark-900 border-t border-dark-700 py-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-400">
          &copy; {new Date().getFullYear()} Tapan Kumar Mandal | All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
