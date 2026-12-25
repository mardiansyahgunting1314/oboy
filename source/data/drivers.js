// Fictional drivers for the simulation.
const DRIVERS = [
  {
    name: 'Budi',
    vehicle: 'motor',
    model: 'Motor matic hitam',
    plate: 'B 0001 OBY',
    rating: 4.9,
  },
  {
    name: 'Sari',
    vehicle: 'motor',
    model: 'Motor matic merah',
    plate: 'B 0002 OBY',
    rating: 4.8,
  },
  {
    name: 'Agus',
    vehicle: 'motor',
    model: 'Motor bebek biru',
    plate: 'B 0003 OBY',
    rating: 4.7,
  },
  {
    name: 'Dewi',
    vehicle: 'mobil',
    model: 'Mobil keluarga putih',
    plate: 'B 0004 OBY',
    rating: 4.9,
  },
  {
    name: 'Rian',
    vehicle: 'mobil',
    model: 'Mobil kota silver',
    plate: 'B 0005 OBY',
    rating: 4.8,
  },
];

export const pickDriver = (vehicle, random = Math.random) => {
  const candidates = DRIVERS.filter(driver => driver.vehicle === vehicle);
  return candidates[Math.floor(random() * candidates.length)];
};
