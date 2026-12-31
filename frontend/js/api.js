/**
 * HUBLI SHAMIYANA SUPPLIERS - API Client
 * Connects vanilla JS frontend to local Node.js Express/HTTP server
 */

// Replace with your live Render backend URL after deploying Step 1
const RENDER_BACKEND_URL = 'https://hubli-shamiyana-api.onrender.com';

const API_BASE =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? '/api'
    : `${RENDER_BACKEND_URL}/api`;

const HSS_API = {
  // Get Company Info
  async getCompany() {
    try {
      const res = await fetch(`${API_BASE}/company`);
      return await res.json();
    } catch (e) {
      console.warn('Using offline company data:', e);
      return {
        phone: '+91 98452 50550',
        phoneSecondary: '+91 94481 12345',
        whatsapp: '+919845250550',
        email: 'hublishamiyana@gmail.com',
        address: 'Opp. Shri Srinivas Garden, Kusugal Road, Keshwapur, Hubballi, Karnataka - 580023'
      };
    }
  },

  // Submit enquiry form
  async submitEnquiry(formData) {
    try {
      const res = await fetch(`${API_BASE}/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      return await res.json();
    } catch (e) {
      return { success: false, error: 'Network error: ' + e.message };
    }
  },

  // Fetch all gallery items
  async getGallery() {
    try {
      const res = await fetch(`${API_BASE}/gallery`);
      return await res.json();
    } catch (e) {
      console.warn('Failed to fetch gallery from API:', e);
      return [];
    }
  },

  // Fetch videos
  async getVideos() {
    try {
      const res = await fetch(`${API_BASE}/videos`);
      return await res.json();
    } catch (e) {
      console.warn('Failed to fetch videos from API:', e);
      return [];
    }
  },

  // Fetch testimonials
  async getTestimonials() {
    try {
      const res = await fetch(`${API_BASE}/testimonials`);
      return await res.json();
    } catch (e) {
      console.warn('Failed to fetch testimonials from API:', e);
      return [];
    }
  },

  // Admin Login
  async adminLogin(username, password) {
    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  // Admin Enquiries
  async getEnquiries() {
    const res = await fetch(`${API_BASE}/enquiries`);
    return await res.json();
  },

  async deleteEnquiry(id) {
    const res = await fetch(`${API_BASE}/enquiry/${id}`, { method: 'DELETE' });
    return await res.json();
  },

  // Admin Gallery
  async addGalleryItem(item) {
    const res = await fetch(`${API_BASE}/gallery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
    return await res.json();
  },

  async deleteGalleryItem(id) {
    const res = await fetch(`${API_BASE}/gallery/${id}`, { method: 'DELETE' });
    return await res.json();
  },

  // Admin Videos
  async addVideoItem(item) {
    const res = await fetch(`${API_BASE}/videos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
    return await res.json();
  },

  async deleteVideoItem(id) {
    const res = await fetch(`${API_BASE}/videos/${id}`, { method: 'DELETE' });
    return await res.json();
  }
};
