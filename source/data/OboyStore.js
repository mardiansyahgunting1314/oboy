import Quote from '../domain/Quote';
import {findService} from '../domain/RideService';
import Trip, {PAYMENT, PHASE} from '../domain/Trip';
import Wallet from '../domain/Wallet';
import {formatRupiah} from '../domain/format';
import {pickDriver} from './drivers';
import {findPlace} from './places';

const STORAGE_KEY = 'oboy:state:v1';
const OPENING_BALANCE = 50000;
const MAX_NAME_LENGTH = 30;

const initialState = () => ({
  name: 'Sobat Oboy',
  wallet: new Wallet({balance: OPENING_BALANCE}),
  activeTrip: null,
  trips: [],
  messages: [],
});

/** Holds all app data, applies the rules and saves every change to storage. */
export default class OboyStore {
  constructor({storage, now = Date.now, random = Math.random}) {
    this.storage = storage;
    this.now = now;
    this.random = random;
    this.state = initialState();
    this.listeners = new Set();
    this.timer = null;
    this.lastSave = Promise.resolve();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  async load() {
    try {
      const saved = JSON.parse(await this.storage.getItem(STORAGE_KEY));
      if (saved) {
        this.state = {
          ...initialState(),
          ...saved,
          wallet: new Wallet(saved.wallet),
          activeTrip: saved.activeTrip ? new Trip(saved.activeTrip) : null,
          trips: saved.trips.map(trip => new Trip(trip)),
        };
      }
    } catch (error) {
      // Unreadable data must not keep the app from opening.
      this.state = initialState();
    }
    this.syncTrip();
    this.emit();
  }

  dispose() {
    clearTimeout(this.timer);
    this.listeners.clear();
  }

  get completedTrips() {
    return this.state.trips.filter(trip => !trip.cancelled).length;
  }

  get unreadCount() {
    return this.state.messages.filter(message => !message.read).length;
  }

  findTrip(id) {
    const {activeTrip, trips} = this.state;
    return activeTrip?.id === id
      ? activeTrip
      : trips.find(trip => trip.id === id);
  }

  quote({serviceId, pickupId, destinationId}) {
    return new Quote({
      service: findService(serviceId),
      pickup: findPlace(pickupId),
      destination: findPlace(destinationId),
      completedTrips: this.completedTrips,
    });
  }

  bookTrip({serviceId, pickupId, destinationId, payment, itemNote = ''}) {
    if (this.state.activeTrip) {
      throw new Error('Masih ada perjalanan yang berjalan.');
    }
    if (!pickupId || !destinationId || pickupId === destinationId) {
      throw new Error('Lokasi jemput dan tujuan harus berbeda.');
    }
    const service = findService(serviceId);
    const problem = service.validate({itemNote});
    if (problem) {
      throw new Error(problem);
    }
    const quote = this.quote({serviceId, pickupId, destinationId});
    if (payment === PAYMENT.BALANCE && !this.state.wallet.canPay(quote.total)) {
      throw new Error('Saldo tidak cukup. Top up dulu atau pilih tunai.');
    }
    const createdAt = this.now();
    const trip = new Trip({
      id: `trip-${createdAt}`,
      serviceId,
      pickupId,
      destinationId,
      payment,
      itemNote: itemNote.trim(),
      distanceKm: quote.distanceKm,
      minutes: quote.minutes,
      fare: quote.fare,
      discount: quote.discount,
      total: quote.total,
      driver: pickDriver(service.vehicle, this.random),
      createdAt,
    });
    this.update({activeTrip: trip});
    this.syncTrip();
    return trip;
  }

  cancelTrip() {
    const {activeTrip, trips} = this.state;
    if (!activeTrip?.canCancelAt(this.now())) {
      throw new Error('Perjalanan sudah tidak bisa dibatalkan.');
    }
    this.update({
      activeTrip: null,
      trips: [activeTrip.cancel(this.now()), ...trips],
    });
    clearTimeout(this.timer);
  }

  rateTrip(id, rating) {
    this.update({
      trips: this.state.trips.map(trip =>
        trip.id === id ? trip.rate(rating) : trip,
      ),
    });
  }

  topUp(amount) {
    this.update({wallet: this.state.wallet.topUp(amount, this.now())});
  }

  redeemPoints() {
    this.update({wallet: this.state.wallet.redeem(this.now())});
  }

  rename(name) {
    const trimmed = name.trim().slice(0, MAX_NAME_LENGTH);
    if (!trimmed) {
      throw new Error('Nama tidak boleh kosong.');
    }
    this.update({name: trimmed});
  }

  markMessagesRead() {
    if (this.unreadCount) {
      this.update({
        messages: this.state.messages.map(message => ({
          ...message,
          read: true,
        })),
      });
    }
  }

  reset() {
    clearTimeout(this.timer);
    this.update(initialState());
  }

  /** Call when the app returns to the foreground: timers may have been paused. */
  resume() {
    this.syncTrip();
    this.emit();
  }

  /** Finishes the active trip when its time is up, else waits for the next phase. */
  syncTrip() {
    clearTimeout(this.timer);
    const {activeTrip} = this.state;
    if (!activeTrip) {
      return;
    }
    const {phase, remainingMs} = activeTrip.progressAt(this.now());
    if (phase === PHASE.COMPLETED) {
      this.completeTrip(activeTrip.complete());
      return;
    }
    this.timer = setTimeout(() => {
      this.syncTrip();
      this.emit();
    }, remainingMs + 20);
  }

  completeTrip(trip) {
    const {wallet, trips, messages} = this.state;
    const service = findService(trip.serviceId);
    const paid =
      trip.payment === PAYMENT.BALANCE
        ? wallet.pay(trip.total, service.name, trip.endedAt)
        : wallet;
    this.update({
      activeTrip: null,
      trips: [trip, ...trips],
      wallet: paid.earnPointsFor(trip.total),
      messages: [
        {
          id: trip.id,
          title: `${service.name} selesai`,
          body: `Tiba di ${
            findPlace(trip.destinationId).name
          }. Total ${formatRupiah(trip.total)}, ${
            trip.payment === PAYMENT.BALANCE
              ? 'dibayar dengan saldo'
              : 'dibayar tunai'
          }.`,
          at: trip.endedAt,
          read: false,
        },
        ...messages,
      ],
    });
  }

  update(changes) {
    this.state = {...this.state, ...changes};
    this.save();
    this.emit();
  }

  save() {
    const snapshot = JSON.stringify(this.state);
    this.lastSave = this.lastSave
      .then(() => this.storage.setItem(STORAGE_KEY, snapshot))
      .catch(() => {});
  }

  emit() {
    this.listeners.forEach(listener => listener());
  }
}
