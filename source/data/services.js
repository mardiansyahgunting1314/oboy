export const SERVICES = {
  bike: {
    id: 'bike',
    title: 'Oboy Bike',
    capacity: '1 penumpang',
    icon: '🛵',
    minimumFare: 10000,
    includedKm: 4,
    perKm: 2500,
    speedKmh: 25,
    promo: {rate: 0.2, max: 5000},
  },
  car: {
    id: 'car',
    title: 'Oboy Car',
    capacity: '4 penumpang',
    icon: '🚗',
    minimumFare: 18000,
    includedKm: 4,
    perKm: 4500,
    speedKmh: 20,
    promo: {rate: 0.1, max: 10000},
  },
};

// Fictional drivers for the simulation.
export const DRIVERS = {
  bike: [
    {name: 'Budi', vehicle: 'Honda Beat', plate: 'B 1234 OBY', rating: '4,9'},
    {name: 'Rina', vehicle: 'Yamaha NMAX', plate: 'B 5678 OBY', rating: '4,8'},
  ],
  car: [
    {
      name: 'Agus',
      vehicle: 'Toyota Avanza',
      plate: 'B 2468 OBY',
      rating: '4,9',
    },
    {name: 'Dewi', vehicle: 'Honda Brio', plate: 'B 1357 OBY', rating: '4,8'},
  ],
};
