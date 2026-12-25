import {bestPromo} from './Promo';

/** Price and travel time for one service between two places. */
export default class Quote {
  constructor({service, pickup, destination, completedTrips}) {
    this.service = service;
    this.distanceKm = pickup.distanceTo(destination);
    this.minutes = service.minutesFor(this.distanceKm);
    this.fare = service.fareFor(this.distanceKm);
    this.promo = bestPromo({
      serviceId: service.id,
      fare: this.fare,
      completedTrips,
    });
    this.discount = this.promo ? this.promo.discountFor(this.fare) : 0;
    this.total = this.fare - this.discount;
  }
}
