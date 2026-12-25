import {SERVICES} from '../data/services';

const EARTH_RADIUS_KM = 6371;
// Roads are longer than the straight line between two points.
const ROAD_FACTOR = 1.3;
const toRad = degrees => (degrees * Math.PI) / 180;

export const roadDistanceKm = (from, to) => {
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) *
      Math.cos(toRad(to.lat)) *
      Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a)) * ROAD_FACTOR;
};

export const fareForDistance = (serviceId, km) => {
  const {minimumFare, includedKm, perKm, promo} = SERVICES[serviceId];
  const raw = minimumFare + Math.max(0, km - includedKm) * perKm;
  const fare = Math.ceil(raw / 500) * 500;
  const discount = Math.min(Math.round(fare * promo.rate), promo.max);
  return {fare, discount, total: fare - discount};
};

export const quoteTrip = (serviceId, from, to) => {
  const km = roadDistanceKm(from, to);
  return {
    km,
    minutes: Math.max(1, Math.round((km / SERVICES[serviceId].speedKmh) * 60)),
    ...fareForDistance(serviceId, km),
  };
};
