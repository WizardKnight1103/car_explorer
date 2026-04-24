/* === UI HELPERS === */

const UI = {
  formatPrice(n) {
    if (n >= 1000000) return `$${(n/1000000).toFixed(1)}M`;
    if (n >= 1000) return `$${(n/1000).toFixed(0)}K`;
    return `$${n.toLocaleString()}`;
  },

  formatCategory(cat) {
    const map = {
      supercar: 'Supercar', hypercar: 'Hypercar',
      sports: 'Sport', electric: 'Eléctrico', luxury: 'Lujo'
    };
    return map[cat] || cat;
  },

  fuelIcon(fuel) {
    return fuel === 'electric' ? '⚡' : '⛽';
  },

  stars(rating) {
    return `<svg viewBox="0 0 12 12" fill="currentColor"><path d="M6 1l1.5 3h3l-2.5 2 1 3L6 7.5 3 9l1-3L1.5 4h3z"/></svg>`;
  },

  renderCard(car, favorites = new Set()) {
    const isFav = favorites.has(car.id);
    return `
    <article class="car-card" data-id="${car.id}" tabindex="0" role="button" aria-label="${car.make} ${car.model}">
      <div class="card-image-wrap">
        <img class="card-image" src="${car.image}" alt="${car.make} ${car.model}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80'">
        <div class="card-image-overlay"></div>
        <span class="card-category-tag ${car.category}">${UI.formatCategory(car.category)}</span>
        <button class="fav-btn ${isFav ? 'active' : ''}" data-fav="${car.id}" aria-label="Favorito" onclick="event.stopPropagation()">
          <svg viewBox="0 0 16 16" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5">
            <path d="M8 13.7s-6.5-3.9-6.5-8.2a4 4 0 0 1 6.5-3.1A4 4 0 0 1 14.5 5.5C14.5 9.8 8 13.7 8 13.7z"/>
          </svg>
        </button>
      </div>
      <div class="card-body">
        <div class="card-make">${car.make} · ${car.year}</div>
        <div class="card-model">${car.model}</div>
        <div class="card-specs">
          <div class="spec-item">
            <span class="spec-val">${car.hp}</span>
            <span class="spec-unit">CV</span>
          </div>
          <div class="spec-item">
            <span class="spec-val">${car.acceleration}s</span>
            <span class="spec-unit">0-100</span>
          </div>
          <div class="spec-item">
            <span class="spec-val">${car.topSpeed}</span>
            <span class="spec-unit">km/h top</span>
          </div>
        </div>
        <div class="card-footer">
          <span class="card-price">${UI.formatPrice(car.price)}</span>
          <span class="card-rating">
            ${UI.stars(car.rating)}
            ${car.rating} <span style="color:var(--text-dim)">(${car.reviews})</span>
          </span>
        </div>
      </div>
    </article>`;
  },

  renderSkeleton(count = 8) {
    return Array(count).fill(0).map(() => `
    <div class="skeleton-card">
      <div class="skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton-line w40"></div>
        <div class="skeleton-line w80"></div>
        <div class="skeleton-line w60"></div>
        <div class="skeleton-line w40"></div>
      </div>
    </div>`).join('');
  },

  renderModal(car, isFav = false) {
    return `
    <div class="modal" role="dialog" aria-modal="true" aria-label="${car.make} ${car.model}">
      <div class="modal-image-wrap">
        <img class="modal-image" src="${car.image}" alt="${car.make} ${car.model}" onerror="this.src='https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80'">
        <div class="modal-image-grad"></div>
        <button class="modal-close" id="modal-close-btn" aria-label="Cerrar">✕</button>
      </div>
      <div class="modal-body">
        <div class="modal-header-row">
          <div>
            <div class="modal-make">${car.make} · <span class="card-category-tag ${car.category}" style="position:static;font-size:0.62rem">${UI.formatCategory(car.category)}</span></div>
            <div class="modal-name">${car.model} <span class="modal-year">'${String(car.year).slice(2)}</span></div>
          </div>
          <div class="modal-price-block">
            <div class="modal-price-label">Precio base</div>
            <div class="modal-price">${UI.formatPrice(car.price)}</div>
          </div>
        </div>
        <p class="modal-desc">${car.description}</p>
        <div class="specs-grid">
          <div class="spec-cell">
            <span class="spec-cell-label">Potencia</span>
            <span class="spec-cell-val">${car.hp}</span>
            <span class="spec-cell-unit">caballos de fuerza</span>
          </div>
          <div class="spec-cell">
            <span class="spec-cell-label">0-100 km/h</span>
            <span class="spec-cell-val">${car.acceleration}s</span>
            <span class="spec-cell-unit">aceleración</span>
          </div>
          <div class="spec-cell">
            <span class="spec-cell-label">Velocidad máx</span>
            <span class="spec-cell-val">${car.topSpeed}</span>
            <span class="spec-cell-unit">km/h</span>
          </div>
          <div class="spec-cell">
            <span class="spec-cell-label">Par motor</span>
            <span class="spec-cell-val">${car.torque}</span>
            <span class="spec-cell-unit">Nm</span>
          </div>
          <div class="spec-cell">
            <span class="spec-cell-label">Peso</span>
            <span class="spec-cell-val">${car.weight}</span>
            <span class="spec-cell-unit">kg</span>
          </div>
          <div class="spec-cell">
            <span class="spec-cell-label">Motor</span>
            <span class="spec-cell-val" style="font-size:0.85rem;font-family:var(--font-body)">${car.engine}</span>
            <span class="spec-cell-unit">${car.origin}</span>
          </div>
          <div class="spec-cell">
            <span class="spec-cell-label">Transmisión</span>
            <span class="spec-cell-val" style="font-size:0.9rem;font-family:var(--font-body)">${car.transmission === 'manual' ? 'Manual' : 'Automática'}</span>
            <span class="spec-cell-unit">cambio</span>
          </div>
          <div class="spec-cell">
            <span class="spec-cell-label">Combustible</span>
            <span class="spec-cell-val" style="font-size:0.9rem;font-family:var(--font-body)">${UI.fuelIcon(car.fuel)} ${car.fuel === 'electric' ? 'Eléctrico' : 'Gasolina'}</span>
            <span class="spec-cell-unit">tipo</span>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-primary" onclick="UI.toast('Configuración disponible próximamente', 'success')">Configurar</button>
          <button class="btn-fav ${isFav ? 'active' : ''}" id="modal-fav-btn" data-id="${car.id}">
            <svg viewBox="0 0 16 16" width="14" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5">
              <path d="M8 13.7s-6.5-3.9-6.5-8.2a4 4 0 0 1 6.5-3.1A4 4 0 0 1 14.5 5.5C14.5 9.8 8 13.7 8 13.7z"/>
            </svg>
            ${isFav ? 'En favoritos' : 'Añadir a favoritos'}
          </button>
          <button class="btn-secondary" onclick="navigator.share ? navigator.share({title:'${car.make} ${car.model}',url:window.location.href}) : UI.toast('Enlace copiado', 'success')">Compartir</button>
        </div>
      </div>
    </div>`;
  },

  toast(msg, type = 'success') {
    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<span class="toast-icon">${icons[type] || ''}</span>${msg}`;
    document.getElementById('toast-container').appendChild(t);
    setTimeout(() => t.remove(), 3000);
  }
};

window.UI = UI;
