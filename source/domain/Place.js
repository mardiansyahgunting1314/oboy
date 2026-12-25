const EARTH_RADIUS_KM = 6371;
// Roads are longer than the straight line between two points.
const ROAD_FACTOR = 1.3;

const toRadians = degrees => (degrees * Math.PI) / 180;

export default class Place {
  constructor({id, name, area, latitude, longitude}) {
    this.id = id;
    this.name = name;
    this.area = area;
    this.latitude = latitude;
    this.longitude = longitude;
    Object.freeze(this);
  }

  /** Estimated road distance in kilometres. */
  distanceTo(other) {
    const dLat = toRadians(other.latitude - this.latitude);
    const dLon = toRadians(other.longitude - this.longitude);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRadians(this.latitude)) *
        Math.cos(toRadians(other.latitude)) *
        Math.sin(dLon / 2) ** 2;
    return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a)) * ROAD_FACTOR;
  }

  matches(query) {
    const text = query.trim().toLowerCase();
    return `${this.name} ${this.area}`.toLowerCase().includes(text);
  }
}
