export default class Promo {
  constructor({
    id,
    title,
    description,
    color,
    serviceIds,
    percent,
    maxDiscount,
    firstTripOnly,
  }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.color = color;
    this.serviceIds = serviceIds;
    this.percent = percent;
    this.maxDiscount = maxDiscount;
    this.firstTripOnly = Boolean(firstTripOnly);
  }

  appliesTo({serviceId, completedTrips}) {
    return (
      this.serviceIds.includes(serviceId) &&
      (!this.firstTripOnly || completedTrips === 0)
    );
  }

  discountFor(fare) {
    return Math.min(this.maxDiscount, Math.floor((fare * this.percent) / 100));
  }
}

export const PROMOS = [
  new Promo({
    id: 'OBOYBARU',
    title: 'Diskon 50% perjalanan pertama',
    description: 'OboyBike dan OboyCar, maksimal Rp 10.000',
    color: '#1f9d61',
    serviceIds: ['bike', 'car'],
    percent: 50,
    maxDiscount: 10000,
    firstTripOnly: true,
  }),
  new Promo({
    id: 'HEMATMOBIL',
    title: 'Naik mobil lebih hemat 20%',
    description: 'Khusus OboyCar, maksimal Rp 15.000',
    color: '#2f6fd0',
    serviceIds: ['car'],
    percent: 20,
    maxDiscount: 15000,
  }),
  new Promo({
    id: 'KIRIMCEPAT',
    title: 'Kirim barang diskon 15%',
    description: 'Khusus OboySend, maksimal Rp 8.000',
    color: '#d9762b',
    serviceIds: ['send'],
    percent: 15,
    maxDiscount: 8000,
  }),
];

/** The promo that saves the most for this order, or null. */
export const bestPromo = ({serviceId, fare, completedTrips}) =>
  PROMOS.filter(promo => promo.appliesTo({serviceId, completedTrips})).reduce(
    (best, promo) =>
      !best || promo.discountFor(fare) > best.discountFor(fare) ? promo : best,
    null,
  );
