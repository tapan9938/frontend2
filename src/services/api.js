const API_URL = import.meta.env.VITE_API_URL || 'https://back2-jnqv.onrender.com/api';

// Certificates API
export const certificatesAPI = {
  getAll: async () => {
    const response = await fetch(`${API_URL}/certificates`);
    if (!response.ok) throw new Error('Failed to fetch certificates');
    return response.json();
  },

  upload: async (file, category) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', category);

    const response = await fetch(`${API_URL}/certificates/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) throw new Error('Failed to upload certificate');
    return response.json();
  },

  delete: async (id, password) => {
    const response = await fetch(`${API_URL}/certificates/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ password }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to delete certificate');
    }
    return response.json();
  },
};

// Reviews API
export const reviewsAPI = {
  getAll: async () => {
    const response = await fetch(`${API_URL}/reviews`);
    if (!response.ok) throw new Error('Failed to fetch reviews');
    return response.json();
  },

  add: async (reviewData) => {
    const response = await fetch(`${API_URL}/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(reviewData),
    });

    if (!response.ok) throw new Error('Failed to add review');
    return response.json();
  },

  getStats: async () => {
    const response = await fetch(`${API_URL}/reviews/stats`);
    if (!response.ok) throw new Error('Failed to fetch review stats');
    return response.json();
  },
};

// Contact API
export const contactAPI = {
  send: async (contactData) => {
    const response = await fetch(`${API_URL}/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactData),
    });

    if (!response.ok) throw new Error('Failed to send message');
    return response.json();
  },

  incrementView: async () => {
    const response = await fetch(`${API_URL}/contact/view`, {
      method: 'POST',
    });

    if (!response.ok) throw new Error('Failed to increment view count');
    return response.json();
  },

  getViews: async () => {
    const response = await fetch(`${API_URL}/contact/views`);
    if (!response.ok) throw new Error('Failed to fetch view count');
    return response.json();
  },
};
