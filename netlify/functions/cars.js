const cars = [
  { id: 1, make: "Ferrari", model: "F40", year: 1992, price: 1400000, category: "supercar", fuel: "gasoline", transmission: "manual", hp: 478, torque: 577, acceleration: 4.1, topSpeed: 324, weight: 1100, engine: "2.9L Twin-Turbo V8", origin: "Italy", color: "#CC0000", rating: 4.9, reviews: 128, image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80", gallery: [], description: "Un ícono atemporal de la ingeniería italiana. El F40 fue el último Ferrari aprobado por Enzo Ferrari y definió una era en el automovilismo.", featured: true },
  { id: 2, make: "Lamborghini", model: "Huracán EVO", year: 2023, price: 261274, category: "supercar", fuel: "gasoline", transmission: "automatic", hp: 640, torque: 600, acceleration: 2.9, topSpeed: 325, weight: 1422, engine: "5.2L V10", origin: "Italy", color: "#F5A623", rating: 4.8, reviews: 95, image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80", gallery: [], description: "El Huracán EVO lleva la experiencia de conducción al siguiente nivel con su tracción integral dinámica y aerodinámica activa.", featured: true },
  { id: 3, make: "Porsche", model: "911 GT3 RS", year: 2023, price: 225250, category: "sports", fuel: "gasoline", transmission: "automatic", hp: 518, torque: 469, acceleration: 3.2, topSpeed: 296, weight: 1430, engine: "4.0L Flat-6", origin: "Germany", color: "#FFFFFF", rating: 4.9, reviews: 204, image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=800&q=80", gallery: [], description: "La evolución definitiva del 911 para uso en pista. El GT3 RS combina tecnología de carreras con usabilidad diaria.", featured: true },
  { id: 4, make: "McLaren", model: "720S", year: 2022, price: 299000, category: "supercar", fuel: "gasoline", transmission: "automatic", hp: 710, torque: 770, acceleration: 2.8, topSpeed: 341, weight: 1283, engine: "4.0L Twin-Turbo V8", origin: "UK", color: "#0066CC", rating: 4.7, reviews: 76, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", gallery: [], description: "Con su chasis monocasco de carbono y tecnología derivada de la Fórmula 1, el 720S es una obra maestra de ingeniería británica.", featured: false },
  { id: 5, make: "Bugatti", model: "Chiron", year: 2023, price: 3200000, category: "hypercar", fuel: "gasoline", transmission: "automatic", hp: 1479, torque: 1600, acceleration: 2.4, topSpeed: 420, weight: 1995, engine: "8.0L Quad-Turbo W16", origin: "France", color: "#000080", rating: 5.0, reviews: 31, image: "https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=800&q=80", gallery: [], description: "La cúspide de la ingeniería automotriz. El Chiron redefine los límites de lo posible con su motor W16 de 1479 CV.", featured: true },
  { id: 6, make: "Tesla", model: "Model S Plaid", year: 2023, price: 135990, category: "electric", fuel: "electric", transmission: "automatic", hp: 1020, torque: 1420, acceleration: 1.99, topSpeed: 322, weight: 2162, engine: "Tri-Motor Electric", origin: "USA", color: "#CC0000", rating: 4.6, reviews: 512, image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80", gallery: [], description: "El sedán eléctrico más rápido del mundo. El Model S Plaid supera los 0-100 km/h en menos de 2 segundos.", featured: false },
  { id: 7, make: "Aston Martin", model: "Vantage", year: 2023, price: 149995, category: "sports", fuel: "gasoline", transmission: "automatic", hp: 503, torque: 685, acceleration: 3.7, topSpeed: 314, weight: 1570, engine: "4.0L Twin-Turbo V8", origin: "UK", color: "#1B5E20", rating: 4.7, reviews: 89, image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80", gallery: [], description: "Elegancia británica con alma de deportivo. El Vantage combina un diseño seductor con prestaciones de nivel supersport.", featured: false },
  { id: 8, make: "Mercedes-AMG", model: "GT Black Series", year: 2021, price: 325000, category: "supercar", fuel: "gasoline", transmission: "automatic", hp: 730, torque: 800, acceleration: 3.2, topSpeed: 325, weight: 1630, engine: "4.0L Twin-Turbo V8", origin: "Germany", color: "#212121", rating: 4.8, reviews: 67, image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80", gallery: [], description: "La versión más extrema del AMG GT. Con aerodinámica de carreras y 730 CV, establece el estándar en Nürburgring.", featured: false },
  { id: 9, make: "BMW", model: "M3 Competition", year: 2023, price: 82995, category: "sports", fuel: "gasoline", transmission: "automatic", hp: 503, torque: 650, acceleration: 3.5, topSpeed: 290, weight: 1730, engine: "3.0L Twin-Turbo I6", origin: "Germany", color: "#1565C0", rating: 4.5, reviews: 341, image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80", gallery: [], description: "El sedán deportivo definitivo. El M3 Competition ofrece un equilibrio perfecto entre comodidad diaria y rendimiento en pista.", featured: false },
  { id: 10, make: "Koenigsegg", model: "Jesko Absolut", year: 2023, price: 3000000, category: "hypercar", fuel: "gasoline", transmission: "automatic", hp: 1600, torque: 1500, acceleration: 2.5, topSpeed: 531, weight: 1320, engine: "5.0L Twin-Turbo V8", origin: "Sweden", color: "#B71C1C", rating: 5.0, reviews: 12, image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=80", gallery: [], description: "Diseñado para romper el récord de velocidad máxima. El Jesko Absolut aspira a superar los 531 km/h.", featured: true },
  { id: 11, make: "Rimac", model: "Nevera", year: 2023, price: 2400000, category: "electric", fuel: "electric", transmission: "automatic", hp: 1914, torque: 2360, acceleration: 1.85, topSpeed: 412, weight: 2150, engine: "Quad-Motor Electric", origin: "Croatia", color: "#4A148C", rating: 4.9, reviews: 24, image: "https://images.unsplash.com/photo-1690046236920-dc7e48e2cdf9?w=800&q=80", gallery: [], description: "El hipercoche eléctrico croata que redefine lo que un eléctrico puede hacer. 1914 CV y 0-100 en 1.85 segundos.", featured: true },
  { id: 12, make: "Ford", model: "GT", year: 2022, price: 500000, category: "supercar", fuel: "gasoline", transmission: "automatic", hp: 660, torque: 746, acceleration: 3.3, topSpeed: 347, weight: 1385, engine: "3.5L EcoBoost V6", origin: "USA", color: "#B22222", rating: 4.6, reviews: 58, image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800&q=80", gallery: [], description: "El sucesor del legendario GT40 que venció a Ferrari en Le Mans. El Ford GT moderno combina herencia y tecnología de vanguardia.", featured: false },
  { id: 13, make: "Pagani", model: "Huayra R", year: 2022, price: 3100000, category: "hypercar", fuel: "gasoline", transmission: "manual", hp: 850, torque: 900, acceleration: 2.7, topSpeed: 370, weight: 1050, engine: "6.0L NA V12", origin: "Italy", color: "#E0E0E0", rating: 5.0, reviews: 8, image: "https://images.unsplash.com/photo-1471479917193-f00955256257?w=800&q=80", gallery: [], description: "Arte sobre ruedas. Horacio Pagani convierte cada coche en una obra maestra artesanal única.", featured: false },
  { id: 14, make: "Rolls-Royce", model: "Phantom", year: 2023, price: 470000, category: "luxury", fuel: "gasoline", transmission: "automatic", hp: 563, torque: 900, acceleration: 5.1, topSpeed: 250, weight: 2560, engine: "6.75L Twin-Turbo V12", origin: "UK", color: "#F5F5DC", rating: 4.8, reviews: 44, image: "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=800&q=80", gallery: [], description: "El pináculo del lujo automovilístico. El Phantom ofrece una experiencia de conducción incomparable con artesanía de primer nivel.", featured: false },
  { id: 15, make: "Chevrolet", model: "Corvette Z06", year: 2023, price: 106395, category: "sports", fuel: "gasoline", transmission: "automatic", hp: 670, torque: 623, acceleration: 2.6, topSpeed: 311, weight: 1524, engine: "5.5L NA V8 DOHC", origin: "USA", color: "#E53935", rating: 4.7, reviews: 287, image: "https://images.unsplash.com/photo-1591768793355-74d04bb6608f?w=800&q=80", gallery: [], description: "El deportivo americano definitivo. El Z06 con su motor flat-plane crank de 8500 RPM suena y rinde como un Ferrari.", featured: true },
  { id: 16, make: "Bentley", model: "Continental GT Speed", year: 2023, price: 291225, category: "luxury", fuel: "gasoline", transmission: "automatic", hp: 659, torque: 900, acceleration: 3.6, topSpeed: 335, weight: 2244, engine: "6.0L Twin-Turbo W12", origin: "UK", color: "#1A237E", rating: 4.7, reviews: 63, image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=800&q=80", gallery: [], description: "Gran turismo por excelencia. El Continental GT Speed combina lujo artesanal británico con prestaciones de deportivo puro.", featured: false }
];

exports.handler = async (event, context) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Content-Type": "application/json"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  const params = event.queryStringParameters || {};
  const { id, search, category, fuel, minPrice, maxPrice, minHp, maxHp, sort, featured, limit, offset } = params;

  // Single car by ID
  if (id) {
    const car = cars.find(c => c.id === parseInt(id));
    if (!car) return { statusCode: 404, headers, body: JSON.stringify({ error: "Car not found" }) };
    return { statusCode: 200, headers, body: JSON.stringify(car) };
  }

  // Filter
  let result = [...cars];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(c =>
      c.make.toLowerCase().includes(q) ||
      c.model.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
    );
  }
  if (category) result = result.filter(c => c.category === category);
  if (fuel) result = result.filter(c => c.fuel === fuel);
  if (minPrice) result = result.filter(c => c.price >= parseInt(minPrice));
  if (maxPrice) result = result.filter(c => c.price <= parseInt(maxPrice));
  if (minHp) result = result.filter(c => c.hp >= parseInt(minHp));
  if (maxHp) result = result.filter(c => c.hp <= parseInt(maxHp));
  if (featured === "true") result = result.filter(c => c.featured);

  // Sort
  if (sort) {
    const [field, dir] = sort.split("_");
    result.sort((a, b) => {
      const val = dir === "desc" ? b[field] - a[field] : a[field] - b[field];
      return val;
    });
  }

  const total = result.length;
  const offsetN = parseInt(offset) || 0;
  const limitN = parseInt(limit) || 16;
  result = result.slice(offsetN, offsetN + limitN);

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ total, offset: offsetN, limit: limitN, data: result })
  };
};
