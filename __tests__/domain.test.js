import {findPlace, PLACES} from '../source/data/places';
import {
  formatDistance,
  formatRupiah,
  greetingFor,
} from '../source/domain/format';
import {bestPromo} from '../source/domain/Promo';
import {
  BikeService,
  CarService,
  SendService,
} from '../source/domain/RideService';
import Trip, {PHASE, TRIP_DURATION_MS} from '../source/domain/Trip';
import Wallet, {MAX_BALANCE} from '../source/domain/Wallet';

describe('format', () => {
  it('writes Indonesian numbers', () => {
    expect(formatRupiah(1250000)).toBe('Rp 1.250.000');
    expect(formatRupiah(-500)).toBe('-Rp 500');
    expect(formatDistance(3.26)).toBe('3,3 km');
  });

  it.each([
    [3, 'Selamat malam'],
    [4, 'Selamat pagi'],
    [11, 'Selamat siang'],
    [15, 'Selamat sore'],
    [19, 'Selamat malam'],
  ])('greets at %i:00', (hour, greeting) => {
    expect(greetingFor(new Date(2025, 0, 1, hour))).toBe(greeting);
  });
});

describe('Place', () => {
  it('estimates the same distance both ways', () => {
    const monas = findPlace('monas');
    const blokM = findPlace('blok-m');
    expect(monas.distanceTo(blokM)).toBeCloseTo(blokM.distanceTo(monas));
    // About 8.1 km in a straight line, times the road factor.
    expect(monas.distanceTo(blokM)).toBeGreaterThan(9.5);
    expect(monas.distanceTo(blokM)).toBeLessThan(11.5);
  });

  it('has unique ids', () => {
    expect(new Set(PLACES.map(place => place.id)).size).toBe(PLACES.length);
  });
});

describe('RideService', () => {
  it('charges the base fare for a short ride', () => {
    expect(new BikeService().fareFor(1)).toBe(8000);
    expect(new BikeService().fareFor(3)).toBe(8000);
  });

  it('adds the per-km fare and rounds up to Rp 500', () => {
    expect(new BikeService().fareFor(5)).toBe(13000);
    expect(new BikeService().fareFor(5.1)).toBe(13500);
    expect(new CarService().fareFor(10)).toBe(51000);
  });

  it('needs an item description for deliveries only', () => {
    expect(new BikeService().validate({})).toBeNull();
    expect(new SendService().validate({itemNote: '  '})).not.toBeNull();
    expect(new SendService().validate({itemNote: 'Dokumen'})).toBeNull();
  });
});

describe('bestPromo', () => {
  it('gives the first-trip promo only once', () => {
    expect(
      bestPromo({serviceId: 'bike', fare: 13000, completedTrips: 0}).id,
    ).toBe('OBOYBARU');
    expect(
      bestPromo({serviceId: 'bike', fare: 13000, completedTrips: 1}),
    ).toBeNull();
  });

  it('picks the biggest discount and respects the maximum', () => {
    const promo = bestPromo({
      serviceId: 'car',
      fare: 100000,
      completedTrips: 0,
    });
    expect(promo.id).toBe('HEMATMOBIL');
    expect(promo.discountFor(100000)).toBe(15000);
  });
});

describe('Trip', () => {
  const trip = new Trip({id: 't', createdAt: 1000});

  it.each([
    [0, PHASE.SEARCHING],
    [4000, PHASE.TO_PICKUP],
    [14000, PHASE.ARRIVED],
    [18000, PHASE.ON_TRIP],
    [TRIP_DURATION_MS, PHASE.COMPLETED],
  ])('after %i ms is in phase %s', (elapsed, phase) => {
    expect(trip.phaseAt(1000 + elapsed)).toBe(phase);
  });

  it('can be cancelled only before the ride starts', () => {
    expect(trip.canCancelAt(1000 + 17999)).toBe(true);
    expect(trip.canCancelAt(1000 + 18000)).toBe(false);
  });
});

describe('Wallet', () => {
  it('rejects a payment above the balance', () => {
    expect(() => new Wallet({balance: 100}).pay(101, 'x', 0)).toThrow(
      'Saldo tidak cukup.',
    );
  });

  it('rejects an invalid or too large top up', () => {
    expect(() => new Wallet().topUp(0, 0)).toThrow();
    expect(() => new Wallet({balance: MAX_BALANCE}).topUp(20000, 0)).toThrow();
  });

  it('exchanges points for balance', () => {
    const wallet = new Wallet({points: 60}).redeem(0);
    expect(wallet).toMatchObject({points: 10, balance: 5000});
    expect(() => wallet.redeem(0)).toThrow('Poin belum cukup.');
  });
});
