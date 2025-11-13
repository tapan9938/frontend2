import React, { useState } from 'react';
import { contactAPI } from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await contactAPI.send(formData);
      alert('Message sent successfully! I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again or contact via WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="section py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="bg-gradient-to-br from-blue-800/95 to-blue-900/95 backdrop-blur-xl p-8 rounded-2xl border-2 border-blue-600/40 shadow-2xl">
            <h3 className="text-2xl font-bold text-center mb-8 text-white">Contact Information</h3>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-6 bg-white/10 rounded-xl hover:bg-white/15 hover:translate-x-2 transition-all duration-300">
                <div className="text-4xl">📞</div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Phone</h4>
                  <p className="text-blue-200">+91 99385 21979</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-6 bg-white/10 rounded-xl hover:bg-white/15 hover:translate-x-2 transition-all duration-300">
                <div className="text-4xl">✉️</div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Email</h4>
                  <p className="text-blue-200">tapankumarmandal954@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-6 bg-white/10 rounded-xl hover:bg-white/15 hover:translate-x-2 transition-all duration-300">
                <div className="text-4xl">📍</div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Location</h4>
                  <p className="text-blue-200">Odisha, India</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919938521979"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-full"
            >
              💬 Chat on WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-800/95 to-gray-900/95 backdrop-blur-xl p-8 rounded-2xl border-2 border-gray-600/40 shadow-2xl">
            <h3 className="text-2xl font-bold text-center mb-8 text-white">Send Message</h3>

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-white font-semibold mb-2">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  placeholder="John Doe"
                />
              </div>

              <div className="mb-6">
                <label className="block text-white font-semibold mb-2">Your Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  placeholder="john@example.com"
                />
              </div>

              <div className="mb-6">
                <label className="block text-white font-semibold mb-2">Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
