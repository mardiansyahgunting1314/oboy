import Place from '../domain/Place';

// Public landmarks in Jakarta with approximate coordinates.
export const PLACES = [
  ['monas', 'Monas', 'Gambir, Jakarta Pusat', -6.1754, 106.8272],
  ['gambir', 'Stasiun Gambir', 'Gambir, Jakarta Pusat', -6.1767, 106.8306],
  ['hi', 'Bundaran HI', 'Menteng, Jakarta Pusat', -6.195, 106.823],
  [
    'tanah-abang',
    'Stasiun Tanah Abang',
    'Tanah Abang, Jakarta Pusat',
    -6.1857,
    106.8108,
  ],
  ['gbk', 'Gelora Bung Karno', 'Senayan, Jakarta Pusat', -6.2186, 106.8018],
  [
    'blok-m',
    'Terminal Blok M',
    'Kebayoran Baru, Jakarta Selatan',
    -6.2437,
    106.8006,
  ],
  [
    'manggarai',
    'Stasiun Manggarai',
    'Tebet, Jakarta Selatan',
    -6.2099,
    106.8502,
  ],
  [
    'ragunan',
    'Kebun Binatang Ragunan',
    'Pasar Minggu, Jakarta Selatan',
    -6.3125,
    106.8202,
  ],
  ['kota-tua', 'Kota Tua', 'Taman Sari, Jakarta Barat', -6.1352, 106.8133],
  ['ancol', 'Ancol', 'Pademangan, Jakarta Utara', -6.1256, 106.8331],
  [
    'tmii',
    'Taman Mini Indonesia Indah',
    'Cipayung, Jakarta Timur',
    -6.3024,
    106.8952,
  ],
  ['soetta', 'Bandara Soekarno-Hatta', 'Tangerang', -6.1256, 106.6559],
].map(
  ([id, name, area, latitude, longitude]) =>
    new Place({id, name, area, latitude, longitude}),
);

export const findPlace = id => PLACES.find(place => place.id === id);
