const RUPIAH_PER_POINT = 1000;

export const REWARD = {points: 50, value: 5000};
export const TOP_UP_AMOUNTS = [20000, 50000, 100000, 200000];
export const MAX_BALANCE = 2000000;

/** Immutable: every change returns a new wallet. */
export default class Wallet {
  constructor({balance = 0, points = 0, entries = []} = {}) {
    this.balance = balance;
    this.points = points;
    this.entries = entries;
  }

  record({title, amount, at}) {
    const entry = {id: `${at}-${this.entries.length}`, title, amount, at};
    return new Wallet({
      balance: this.balance + amount,
      points: this.points,
      entries: [entry, ...this.entries],
    });
  }

  canPay(amount) {
    return this.balance >= amount;
  }

  topUp(amount, at) {
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new Error('Nominal top up tidak valid.');
    }
    if (this.balance + amount > MAX_BALANCE) {
      throw new Error('Saldo maksimal Rp 2.000.000.');
    }
    return this.record({title: 'Top up', amount, at});
  }

  pay(amount, title, at) {
    if (!this.canPay(amount)) {
      throw new Error('Saldo tidak cukup.');
    }
    return this.record({title, amount: -amount, at});
  }

  earnPointsFor(amount) {
    return new Wallet({
      ...this,
      points: this.points + Math.floor(amount / RUPIAH_PER_POINT),
    });
  }

  canRedeem() {
    return this.points >= REWARD.points;
  }

  redeem(at) {
    if (!this.canRedeem()) {
      throw new Error('Poin belum cukup.');
    }
    return new Wallet({
      ...this,
      points: this.points - REWARD.points,
    }).record({title: 'Tukar poin', amount: REWARD.value, at});
  }
}
