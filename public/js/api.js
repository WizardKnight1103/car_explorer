/* === API CLIENT === */
const API_BASE = '/api/cars';

const CarAPI = {
  async getCars(params = {}) {
    const url = new URL(API_BASE, window.location.origin);
    Object.entries(params).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') url.searchParams.set(k, v);
    });
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error('Failed to fetch cars');
    return res.json();
  },

  async getCarById(id) {
    const res = await fetch(`${API_BASE}?id=${id}`);
    if (!res.ok) throw new Error('Car not found');
    return res.json();
  },

  async getFeatured() {
    return this.getCars({ featured: true, limit: 8 });
  }
};

window.CarAPI = CarAPI;
