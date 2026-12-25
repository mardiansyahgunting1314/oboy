import OboyStore from '../source/data/OboyStore';
import {PAYMENT, PHASE, TRIP_DURATION_MS} from '../source/domain/Trip';

class MemoryStorage {
  data = {};

  getItem = async key => this.data[key] ?? null;

  setItem = async (key, value) => {
    this.data[key] = value;
  };
}

const ORDER = {
  serviceId: 'bike',
  pickupId: 'monas',
  destinationId: 'hi',
  payment: PAYMENT.BALANCE,
};

describe('OboyStore', () => {
  let storage;
  let store;

  const createStore = () => new OboyStore({storage, random: () => 0});

  beforeEach(async () => {
    jest.useFakeTimers();
    storage = new MemoryStorage();
    store = createStore();
    await store.load();
  });

  afterEach(() => {
    store.dispose();
    jest.useRealTimers();
  });

  it('runs a trip to the end and charges it once', () => {
    const trip = store.bookTrip(ORDER);
    expect(store.state.wallet.balance).toBe(50000);
    jest.advanceTimersByTime(TRIP_DURATION_MS + 1000);
    store.resume();
    expect(store.state.activeTrip).toBeNull();
    expect(store.findTrip(trip.id).phaseAt(Date.now())).toBe(PHASE.COMPLETED);
    expect(store.state.wallet.balance).toBe(50000 - trip.total);
    expect(store.state.wallet.points).toBe(Math.floor(trip.total / 1000));
    expect(store.state.wallet.entries).toHaveLength(1);
    expect(store.unreadCount).toBe(1);
  });

  it('does not touch the balance for a cash trip', () => {
    store.bookTrip({...ORDER, payment: PAYMENT.CASH});
    jest.advanceTimersByTime(TRIP_DURATION_MS + 1000);
    expect(store.state.trips).toHaveLength(1);
    expect(store.state.wallet.balance).toBe(50000);
  });

  it('cancels for free, and not once the ride has started', () => {
    store.bookTrip(ORDER);
    jest.advanceTimersByTime(5000);
    store.cancelTrip();
    expect(store.state.trips[0].cancelled).toBe(true);
    expect(store.state.wallet.balance).toBe(50000);
    expect(store.completedTrips).toBe(0);

    store.bookTrip(ORDER);
    jest.advanceTimersByTime(18500);
    expect(() => store.cancelTrip()).toThrow('tidak bisa dibatalkan');
  });

  it('rejects orders that cannot be made', () => {
    expect(() => store.bookTrip({...ORDER, destinationId: 'monas'})).toThrow(
      'harus berbeda',
    );
    expect(() =>
      store.bookTrip({...ORDER, serviceId: 'car', destinationId: 'soetta'}),
    ).toThrow('Saldo tidak cukup');
    expect(() => store.bookTrip({...ORDER, serviceId: 'send'})).toThrow(
      'barang',
    );
    store.bookTrip(ORDER);
    expect(() => store.bookTrip(ORDER)).toThrow('Masih ada perjalanan');
  });

  it('finishes a trip that ended while the app was closed', async () => {
    const trip = store.bookTrip(ORDER);
    await store.lastSave;
    store.dispose();
    jest.setSystemTime(Date.now() + 60 * 60 * 1000);

    store = createStore();
    await store.load();
    expect(store.state.activeTrip).toBeNull();
    expect(store.findTrip(trip.id).endedAt).toBe(
      trip.createdAt + TRIP_DURATION_MS,
    );
    expect(store.state.wallet.balance).toBe(50000 - trip.total);
  });

  it('opens with fresh data when the saved data is damaged', async () => {
    storage.data['oboy:state:v1'] = '{broken';
    store = createStore();
    await store.load();
    expect(store.state.wallet.balance).toBe(50000);
  });
});
