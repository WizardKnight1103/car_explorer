/* === MAIN APP === */

const App = {
  state: {
    cars: [],
    total: 0,
    loading: false,
    view: 'grid', // grid | list | favorites
    filters: {
      search: '',
      category: '',
      fuel: '',
      sort: 'rating_desc',
      minHp: 0,
      maxHp: 2000,
      maxPrice: 4000000,
    },
    favorites: new Set(),
    currentCar: null,
    deferredInstall: null,
  },

  init() {
    this.loadFavorites();
    this.registerSW();
    this.bindEvents();
    this.fetchCars();
    this.setupInstallPrompt();
    this.setupOffline();
    this.updateFavBadge();

    // Hide loader after a brief animation
    setTimeout(() => {
      document.getElementById('app-loader').classList.add('hidden');
    }, 1600);

    // Handle URL params
    const params = new URLSearchParams(window.location.search);
    if (params.get('view') === 'favorites') this.showFavorites();
  },

  /* ---- SERVICE WORKER ---- */
  registerSW() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log('SW registered:', reg.scope))
        .catch(err => console.warn('SW failed:', err));
    }
  },

  /* ---- INSTALL PROMPT ---- */
  setupInstallPrompt() {
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      this.state.deferredInstall = e;
      const banner = document.getElementById('install-banner');
      if (banner && !localStorage.getItem('install-dismissed')) {
        setTimeout(() => banner.classList.add('visible'), 3000);
      }
    });

    document.getElementById('install-btn')?.addEventListener('click', async () => {
      if (this.state.deferredInstall) {
        this.state.deferredInstall.prompt();
        const { outcome } = await this.state.deferredInstall.userChoice;
        if (outcome === 'accepted') {
          UI.toast('¡App instalada! 🎉', 'success');
          document.getElementById('install-banner').classList.remove('visible');
        }
        this.state.deferredInstall = null;
      }
    });

    document.getElementById('install-close')?.addEventListener('click', () => {
      document.getElementById('install-banner').classList.remove('visible');
      localStorage.setItem('install-dismissed', '1');
    });
  },

  /* ---- OFFLINE ---- */
  setupOffline() {
    const update = () => {
      document.body.classList.toggle('offline', !navigator.onLine);
      if (!navigator.onLine) UI.toast('Sin conexión — modo offline', 'error');
      else UI.toast('Conexión restaurada', 'success');
    };
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    if (!navigator.onLine) document.body.classList.add('offline');
  },

  /* ---- FAVORITES ---- */
  loadFavorites() {
    try {
      const saved = JSON.parse(localStorage.getItem('car-favorites') || '[]');
      this.state.favorites = new Set(saved);
    } catch { this.state.favorites = new Set(); }
  },

  saveFavorites() {
    localStorage.setItem('car-favorites', JSON.stringify([...this.state.favorites]));
  },

  toggleFavorite(id) {
    const numId = Number(id);
    if (this.state.favorites.has(numId)) {
      this.state.favorites.delete(numId);
      UI.toast('Eliminado de favoritos', 'info');
    } else {
      this.state.favorites.add(numId);
      UI.toast('Añadido a favoritos ❤️', 'success');
    }
    this.saveFavorites();
    this.updateFavBadge();
    this.updateFavButtons(numId);
  },

  updateFavBadge() {
    const badge = document.getElementById('fav-badge');
    const count = this.state.favorites.size;
    if (badge) {
      badge.textContent = count;
      badge.classList.toggle('visible', count > 0);
    }
  },

  updateFavButtons(id) {
    const isFav = this.state.favorites.has(id);
    // Card buttons
    document.querySelectorAll(`.fav-btn[data-fav="${id}"]`).forEach(btn => {
      btn.classList.toggle('active', isFav);
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', isFav ? 'currentColor' : 'none');
    });
    // Modal button
    const modalBtn = document.getElementById('modal-fav-btn');
    if (modalBtn && Number(modalBtn.dataset.id) === id) {
      modalBtn.classList.toggle('active', isFav);
      const svg = modalBtn.querySelector('svg');
      if (svg) svg.setAttribute('fill', isFav ? 'currentColor' : 'none');
      modalBtn.innerHTML = `<svg viewBox="0 0 16 16" width="14" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"><path d="M8 13.7s-6.5-3.9-6.5-8.2a4 4 0 0 1 6.5-3.1A4 4 0 0 1 14.5 5.5C14.5 9.8 8 13.7 8 13.7z"/></svg> ${isFav ? 'En favoritos' : 'Añadir a favoritos'}`;
    }
  },

  /* ---- FETCH ---- */
  async fetchCars() {
    this.state.loading = true;
    const grid = document.getElementById('cars-grid');
    grid.innerHTML = UI.renderSkeleton(8);

    const { filters } = this.state;
    const params = {
      search: filters.search,
      category: filters.category,
      fuel: filters.fuel,
      sort: filters.sort,
      maxPrice: filters.maxPrice < 4000000 ? filters.maxPrice : '',
      minHp: filters.minHp > 0 ? filters.minHp : '',
      maxHp: filters.maxHp < 2000 ? filters.maxHp : '',
    };

    try {
      const res = await CarAPI.getCars(params);
      this.state.cars = res.data;
      this.state.total = res.total;
      this.renderCars();
    } catch (err) {
      grid.innerHTML = `<div class="empty-state">
        <div class="empty-icon">⚠️</div>
        <div class="empty-title">Error al cargar</div>
        <div class="empty-sub">Verifica tu conexión o recarga la página</div>
      </div>`;
      UI.toast('Error al cargar los coches', 'error');
    } finally {
      this.state.loading = false;
    }
    this.updateResultsInfo();
  },

  /* ---- RENDER ---- */
  renderCars() {
    const grid = document.getElementById('cars-grid');
    const { cars, favorites } = this.state;

    if (!cars.length) {
      grid.innerHTML = `<div class="empty-state">
        <div class="empty-icon">🏎</div>
        <div class="empty-title">Sin resultados</div>
        <div class="empty-sub">Prueba con otros filtros o términos de búsqueda</div>
      </div>`;
      return;
    }

    grid.innerHTML = cars.map((car, i) => {
      const html = UI.renderCard(car, favorites);
      return html.replace('class="car-card"', `class="car-card" style="animation-delay:${i * 40}ms"`);
    }).join('');
  },

  updateResultsInfo() {
    const el = document.getElementById('results-count');
    if (el) el.innerHTML = `<span>${this.state.total}</span> coches encontrados`;
  },

  /* ---- EVENTS ---- */
  bindEvents() {
    // Search
    const searchInput = document.getElementById('search-input');
    let searchTimeout;
    searchInput?.addEventListener('input', e => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        this.state.filters.search = e.target.value.trim();
        this.fetchCars();
      }, 350);
    });

    // Category filters
    document.querySelectorAll('.filter-chip[data-cat]').forEach(chip => {
      chip.addEventListener('click', () => {
        const cat = chip.dataset.cat;
        this.state.filters.category = this.state.filters.category === cat ? '' : cat;
        document.querySelectorAll('.filter-chip[data-cat]').forEach(c => {
          c.classList.toggle('active', c.dataset.cat === this.state.filters.category);
        });
        this.fetchCars();
      });
    });

    // Fuel filters
    document.querySelectorAll('.filter-chip[data-fuel]').forEach(chip => {
      chip.addEventListener('click', () => {
        const fuel = chip.dataset.fuel;
        this.state.filters.fuel = this.state.filters.fuel === fuel ? '' : fuel;
        document.querySelectorAll('.filter-chip[data-fuel]').forEach(c => {
          c.classList.toggle('active', c.dataset.fuel === this.state.filters.fuel);
        });
        this.fetchCars();
      });
    });

    // Sort
    document.getElementById('sort-select')?.addEventListener('change', e => {
      this.state.filters.sort = e.target.value;
      this.fetchCars();
    });

    // Price range
    const priceRange = document.getElementById('price-range');
    priceRange?.addEventListener('input', e => {
      const val = parseInt(e.target.value);
      this.state.filters.maxPrice = val;
      document.getElementById('price-val').textContent = UI.formatPrice(val);
      this.setRangeProgress(priceRange);
    });
    priceRange?.addEventListener('change', () => this.fetchCars());

    // HP range
    const hpRange = document.getElementById('hp-range');
    hpRange?.addEventListener('input', e => {
      const val = parseInt(e.target.value);
      this.state.filters.maxHp = val;
      document.getElementById('hp-val').textContent = val + ' CV';
      this.setRangeProgress(hpRange);
    });
    hpRange?.addEventListener('change', () => this.fetchCars());

    // Reset
    document.getElementById('reset-btn')?.addEventListener('click', () => this.resetFilters());

    // View toggle
    document.getElementById('view-grid')?.addEventListener('click', () => this.setView('grid'));
    document.getElementById('view-list')?.addEventListener('click', () => this.setView('list'));

    // Favorites view
    document.getElementById('fav-icon-btn')?.addEventListener('click', () => {
      if (this.state.view === 'favorites') this.showMain();
      else this.showFavorites();
    });

    // Grid clicks (delegation)
    document.getElementById('cars-grid')?.addEventListener('click', e => {
      const card = e.target.closest('.car-card');
      const favBtn = e.target.closest('.fav-btn');
      if (favBtn) {
        this.toggleFavorite(Number(favBtn.dataset.fav));
        return;
      }
      if (card) this.openModal(Number(card.dataset.id));
    });

    // Grid keyboard
    document.getElementById('cars-grid')?.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.car-card');
        if (card) { e.preventDefault(); this.openModal(Number(card.dataset.id)); }
      }
    });

    // Modal close
    document.getElementById('modal-overlay')?.addEventListener('click', e => {
      if (e.target.id === 'modal-overlay') this.closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') this.closeModal();
    });

    // Modal fav button (delegation)
    document.getElementById('modal-overlay')?.addEventListener('click', e => {
      const btn = e.target.closest('#modal-fav-btn');
      if (btn) this.toggleFavorite(Number(btn.dataset.id));
      const close = e.target.closest('#modal-close-btn');
      if (close) this.closeModal();
    });

    // Mobile filter toggle
    document.getElementById('mobile-filter-toggle')?.addEventListener('click', () => {
      const inner = document.querySelector('.sidebar-inner');
      inner?.classList.toggle('open');
    });
  },

  setRangeProgress(input) {
    const min = parseFloat(input.min) || 0;
    const max = parseFloat(input.max) || 100;
    const val = parseFloat(input.value);
    const pct = ((val - min) / (max - min)) * 100;
    input.style.setProperty('--val', pct + '%');
  },

  resetFilters() {
    this.state.filters = {
      search: '', category: '', fuel: '',
      sort: 'rating_desc', minHp: 0, maxHp: 2000, maxPrice: 4000000
    };
    document.getElementById('search-input').value = '';
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    document.getElementById('sort-select').value = 'rating_desc';
    const pr = document.getElementById('price-range');
    const hr = document.getElementById('hp-range');
    if (pr) { pr.value = pr.max; document.getElementById('price-val').textContent = UI.formatPrice(4000000); this.setRangeProgress(pr); }
    if (hr) { hr.value = hr.max; document.getElementById('hp-val').textContent = '2000 CV'; this.setRangeProgress(hr); }
    this.fetchCars();
    UI.toast('Filtros restablecidos', 'info');
  },

  setView(v) {
    this.state.view = v;
    const grid = document.getElementById('cars-grid');
    grid?.classList.toggle('list-view', v === 'list');
    document.getElementById('view-grid')?.classList.toggle('active', v === 'grid');
    document.getElementById('view-list')?.classList.toggle('active', v === 'list');
  },

  showFavorites() {
    this.state.view = 'favorites';
    document.getElementById('main-view').style.display = 'none';
    const fv = document.getElementById('fav-view');
    fv.style.display = 'block';
    document.getElementById('fav-icon-btn')?.classList.add('active');

    const favGrid = document.getElementById('fav-grid');
    const favCars = this.state.cars.length
      ? this.state.cars.filter(c => this.state.favorites.has(c.id))
      : [];

    // Fetch all cars to show favorites
    CarAPI.getCars({}).then(res => {
      const all = res.data;
      const favs = all.filter(c => this.state.favorites.has(c.id));
      if (!favs.length) {
        favGrid.innerHTML = `<div class="empty-state">
          <div class="empty-icon">💛</div>
          <div class="empty-title">Sin favoritos aún</div>
          <div class="empty-sub">Añade coches a tus favoritos desde el catálogo</div>
        </div>`;
      } else {
        favGrid.innerHTML = favs.map(car => UI.renderCard(car, this.state.favorites)).join('');
      }
    }).catch(() => {
      favGrid.innerHTML = '<div class="empty-state"><div class="empty-title">Error al cargar</div></div>';
    });

    // Bind events in fav grid
    favGrid.onclick = e => {
      const card = e.target.closest('.car-card');
      const favBtn = e.target.closest('.fav-btn');
      if (favBtn) { this.toggleFavorite(Number(favBtn.dataset.fav)); return; }
      if (card) this.openModal(Number(card.dataset.id));
    };
  },

  showMain() {
    this.state.view = 'grid';
    document.getElementById('main-view').style.display = '';
    document.getElementById('fav-view').style.display = 'none';
    document.getElementById('fav-icon-btn')?.classList.remove('active');
  },

  /* ---- MODAL ---- */
  async openModal(id) {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.remove('hidden');
    overlay.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:200px;color:var(--text-muted);font-family:var(--font-mono);font-size:0.75rem;letter-spacing:0.2em">CARGANDO...</div>';
    document.body.style.overflow = 'hidden';

    try {
      const car = await CarAPI.getCarById(id);
      this.state.currentCar = car;
      const isFav = this.state.favorites.has(car.id);
      overlay.innerHTML = UI.renderModal(car, isFav);
    } catch {
      overlay.innerHTML = `<div class="modal" style="padding:2rem;text-align:center">
        <div style="font-size:2rem;margin-bottom:1rem">⚠️</div>
        <div style="color:var(--text-muted)">No se pudo cargar el coche</div>
        <button class="btn-secondary" style="margin-top:1rem" onclick="App.closeModal()">Cerrar</button>
      </div>`;
    }
  },

  closeModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
    this.state.currentCar = null;
  }
};

window.App = App;
document.addEventListener('DOMContentLoaded', () => App.init());
