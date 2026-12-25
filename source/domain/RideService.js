const ROUNDING = 500;

/** Base class: what every bookable service has in common. */
export default class RideService {
  constructor({id, name, description, baseFare, baseKm, perKm, speedKmh}) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.baseFare = baseFare;
    this.baseKm = baseKm;
    this.perKm = perKm;
    this.speedKmh = speedKmh;
  }

  /** Driver vehicle this service needs. */
  get vehicle() {
    return 'motor';
  }

  fareFor(distanceKm) {
    const extraKm = Math.max(0, distanceKm - this.baseKm);
    const fare = this.baseFare + extraKm * this.perKm;
    return Math.ceil(fare / ROUNDING) * ROUNDING;
  }

  minutesFor(distanceKm) {
    return Math.max(1, Math.round((distanceKm / this.speedKmh) * 60));
  }

  /** Returns an error message, or null when the order details are complete. */
  validate(_details) {
    return null;
  }
}

export class BikeService extends RideService {
  constructor() {
    super({
      id: 'bike',
      name: 'OboyBike',
      description: 'Ojek motor, 1 penumpang',
      baseFare: 8000,
      baseKm: 3,
      perKm: 2500,
      speedKmh: 25,
    });
  }
}

export class CarService extends RideService {
  constructor() {
    super({
      id: 'car',
      name: 'OboyCar',
      description: 'Mobil, sampai 4 penumpang',
      baseFare: 15000,
      baseKm: 2,
      perKm: 4500,
      speedKmh: 20,
    });
  }

  get vehicle() {
    return 'mobil';
  }
}

export class SendService extends RideService {
  constructor() {
    super({
      id: 'send',
      name: 'OboySend',
      description: 'Kirim barang dengan motor',
      baseFare: 10000,
      baseKm: 3,
      perKm: 2800,
      speedKmh: 25,
    });
  }

  validate({itemNote = ''} = {}) {
    return itemNote.trim() ? null : 'Tulis dulu barang yang akan dikirim.';
  }
}

export const SERVICES = [
  new BikeService(),
  new CarService(),
  new SendService(),
];

export const findService = id => SERVICES.find(service => service.id === id);
