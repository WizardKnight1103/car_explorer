# 🏎 Car Explorer PWA

Una Progressive Web App para explorar los coches más espectaculares del mundo, con API propia desplegada en Netlify Functions.

![Car Explorer](https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=80)

## ✨ Features

- **PWA completa** — instalable en móvil/desktop, funciona offline
- **API REST propia** — Netlify Functions con 16 coches y filtrado avanzado
- **Búsqueda en tiempo real** — por marca, modelo, descripción
- **Filtros avanzados** — categoría, combustible, precio, potencia
- **Vista detalle** — specs completas de cada coche
- **Favoritos persistentes** — guardados en localStorage
- **Vista grid/lista** — adaptable a preferencia
- **Modo offline** — Service Worker con caché inteligente
- **Responsive** — optimizado para móvil, tablet y desktop

## 🚀 Deploy en Netlify

### Opción 1: Desde GitHub (recomendado)

1. **Sube a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "feat: Car Explorer PWA inicial"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/car-explorer.git
   git push -u origin main
   ```

2. **Conecta con Netlify:**
   - Ve a [netlify.com](https://netlify.com) → "Add new site" → "Import an existing project"
   - Selecciona tu repositorio GitHub
   - Configuración de build:
     - **Build command:** (dejar vacío)
     - **Publish directory:** `public`
     - **Functions directory:** `netlify/functions`
   - Click en **Deploy site** 🚀

### Opción 2: Drag & Drop

- Arrastra la carpeta `public` directamente a [app.netlify.com](https://app.netlify.com)
- ⚠️ Las Netlify Functions NO funcionan con este método; la API usará datos offline

## 🛠 Desarrollo local

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Instalar dependencias
npm install

# Iniciar servidor local (con Functions)
netlify dev
```

La app estará en `http://localhost:8888` con la API en `http://localhost:8888/api/cars`.

## 📡 API Reference

**Base URL:** `https://TU-SITIO.netlify.app/api/cars`

### GET /api/cars

Obtiene el listado de coches con soporte para filtrado y paginación.

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `search` | string | Busca en marca, modelo y descripción |
| `category` | string | `supercar`, `hypercar`, `sports`, `electric`, `luxury` |
| `fuel` | string | `gasoline`, `electric` |
| `minPrice` | number | Precio mínimo en USD |
| `maxPrice` | number | Precio máximo en USD |
| `minHp` | number | Potencia mínima en CV |
| `maxHp` | number | Potencia máxima en CV |
| `sort` | string | `price_asc`, `price_desc`, `hp_desc`, `rating_desc`, `acceleration_asc`, `topSpeed_desc` |
| `featured` | boolean | Mostrar solo destacados |
| `limit` | number | Resultados por página (default: 16) |
| `offset` | number | Desplazamiento para paginación |

**Ejemplo:**
```
GET /api/cars?category=hypercar&sort=hp_desc&limit=5
```

**Respuesta:**
```json
{
  "total": 3,
  "offset": 0,
  "limit": 5,
  "data": [
    {
      "id": 10,
      "make": "Koenigsegg",
      "model": "Jesko Absolut",
      "year": 2023,
      "price": 3000000,
      "category": "hypercar",
      "hp": 1600,
      "acceleration": 2.5,
      "topSpeed": 531,
      ...
    }
  ]
}
```

### GET /api/cars?id=:id

Obtiene un coche por ID.

```
GET /api/cars?id=5
```

## 📁 Estructura del proyecto

```
car-explorer/
├── public/                    # Frontend estático
│   ├── index.html             # App principal
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service Worker
│   ├── css/
│   │   └── main.css           # Estilos (tema editorial oscuro)
│   ├── js/
│   │   ├── api.js             # Cliente API
│   │   ├── ui.js              # Helpers de UI
│   │   └── app.js             # Lógica principal
│   └── icons/                 # Iconos PWA (72-512px)
├── netlify/
│   └── functions/
│       └── cars.js            # API serverless
├── netlify.toml               # Configuración Netlify
├── package.json
└── README.md
```

## 🎨 Stack técnico

- **Frontend:** HTML5, CSS3, JavaScript ES6+ (sin frameworks)
- **Backend:** Netlify Functions (Node.js serverless)
- **PWA:** Service Worker, Web App Manifest, IndexedDB-ready
- **Fuentes:** Bebas Neue + DM Sans + DM Mono (Google Fonts)
- **Hosting:** Netlify (CDN global, HTTPS automático)

## 📱 Instalar como app

1. Abre la URL en Chrome/Edge/Safari
2. Aparecerá un banner "Instalar Car Explorer"
3. En iOS: Safari → Compartir → Añadir a pantalla de inicio
4. En Android: Chrome → menú → Instalar app

## 🔧 Personalización

### Añadir más coches
Edita el array `cars` en `netlify/functions/cars.js`:

```js
{
  id: 17,
  make: "Mi Marca",
  model: "Mi Modelo",
  year: 2024,
  price: 500000,
  category: "supercar", // supercar | hypercar | sports | electric | luxury
  fuel: "gasoline",     // gasoline | electric
  transmission: "automatic", // automatic | manual
  hp: 700,
  torque: 750,
  acceleration: 3.0,
  topSpeed: 320,
  weight: 1500,
  engine: "4.0L V8",
  origin: "Italy",
  color: "#FF0000",
  rating: 4.5,
  reviews: 50,
  image: "https://URL-DE-LA-IMAGEN.jpg",
  description: "Descripción del coche...",
  featured: false
}
```

## 📄 Licencia

MIT — libre para uso personal y comercial.
