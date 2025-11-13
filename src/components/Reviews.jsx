import React, { useState, useEffect } from 'react';
import { reviewsAPI } from '../services/api';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [reviewStats, setReviewStats] = useState({ total: 0, average: 0 });
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState({ name: '', comment: '' });

  useEffect(() => {
    loadReviews();
    loadStats();
  }, []);

  const loadReviews = async () => {
    try {
      const data = await reviewsAPI.getAll();
      setReviews(data);
    } catch (error) {
      console.error('Error loading reviews:', error);
    }
  };

  const loadStats = async () => {
    try {
      const data = await reviewsAPI.getStats();
      setReviewStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (selectedRating === 0) {
      alert('Please select a rating!');
      return;
    }

    try {
      await reviewsAPI.add({
        name: formData.name,
        rating: selectedRating,
        comment: formData.comment
      });

      // Reload reviews
      await loadReviews();
      await loadStats();

      // Reset form
      setFormData({ name: '', comment: '' });
      setSelectedRating(0);
      alert('Thank you for your review!');
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Failed to submit review. Please try again.');
    }
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <section id="reviews" className="section py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Client Reviews</h2>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-8">
          {/* Add Review Form */}
          <div className="bg-gradient-to-br from-green-800/95 to-green-900/95 backdrop-blur-xl p-8 rounded-2xl border-2 border-green-600/40 shadow-2xl sticky top-24">
            <h3 className="text-2xl font-bold text-center mb-6 text-white">Share Your Experience</h3>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-white font-semibold mb-2">Your Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="Enter your name"
                />
              </div>

              <div className="mb-6">
                <label className="block text-white font-semibold mb-3">Rating</label>
                <div className="flex gap-2 justify-center p-4 bg-white/10 rounded-lg">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <span
                      key={rating}
                      className={`text-5xl cursor-pointer transition-all duration-300 ${
                        rating <= (hoverRating || selectedRating)
                          ? 'text-yellow-400 scale-110'
                          : 'text-white/30'
                      }`}
                      onClick={() => setSelectedRating(rating)}
                      onMouseEnter={() => setHoverRating(rating)}
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-white font-semibold mb-2">Your Review</label>
                <textarea
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                  placeholder="Share your thoughts about my work..."
                />
              </div>

              <button type="submit" className="btn btn-primary w-full">
                Submit Review
              </button>
            </form>
          </div>

          {/* Reviews Display */}
          <div className="bg-gradient-to-br from-brown-800/95 to-brown-900/95 backdrop-blur-xl p-8 rounded-2xl border-2 border-brown-600/40 shadow-2xl">
            <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
              <h3 className="text-2xl font-bold text-white">What Others Say</h3>
              
              <div className="text-center bg-white/10 px-6 py-4 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold text-yellow-400">
                    {reviewStats.average ? reviewStats.average.toFixed(1) : '0.0'}
                  </span>
                  <div>
                    <div className="text-yellow-400 text-xl">
                      {renderStars(Math.round(reviewStats.average || 0))}
                    </div>
                    <div className="text-white/70 text-sm mt-1">
                      ({reviewStats.total} reviews)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-h-[600px] overflow-y-auto pr-4 space-y-4">
              {reviews.length === 0 ? (
                <div className="text-center py-16 text-white/70">
                  <p className="text-xl">No reviews yet. Be the first to review!</p>
                </div>
              ) : (
                reviews.map((review) => {
                  const initials = review.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .toUpperCase();
                  const reviewDate = new Date(review.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  });

                  return (
                    <div
                      key={review.id}
                      className="bg-white/10 backdrop-blur-md p-6 rounded-xl border-l-4 border-yellow-400 hover:bg-white/15 hover:translate-x-2 transition-all duration-300"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-lg">
                            {initials}
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">{review.name}</h4>
                            <p className="text-white/60 text-sm">{reviewDate}</p>
                          </div>
                        </div>
                        <div className="text-yellow-400 text-lg">
                          {renderStars(review.rating)}
                        </div>
                      </div>
                      <p className="text-white/80 italic">"{review.comment}"</p>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
