export const PHASE = {
  SEARCHING: 'searching',
  TO_PICKUP: 'toPickup',
  ARRIVED: 'arrived',
  ON_TRIP: 'onTrip',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const PAYMENT = {BALANCE: 'balance', CASH: 'cash'};

// Simulated durations. A real trip would get these from the driver's position.
const TIMELINE = [
  {phase: PHASE.SEARCHING, ms: 4000},
  {phase: PHASE.TO_PICKUP, ms: 10000},
  {phase: PHASE.ARRIVED, ms: 4000},
  {phase: PHASE.ON_TRIP, ms: 15000},
];

export const TRIP_DURATION_MS = TIMELINE.reduce(
  (sum, step) => sum + step.ms,
  0,
);

/**
 * One order. The phase is derived from the time since the order was made, so a
 * trip stays correct when the app is in the background or was closed.
 */
export default class Trip {
  constructor(data) {
    Object.assign(this, {
      endedAt: null,
      cancelled: false,
      rating: 0,
      itemNote: '',
      ...data,
    });
  }

  progressAt(now) {
    if (this.cancelled) {
      return {phase: PHASE.CANCELLED, ratio: 1, remainingMs: 0};
    }
    let elapsed = this.endedAt
      ? TRIP_DURATION_MS
      : Math.max(0, now - this.createdAt);
    for (const {phase, ms} of TIMELINE) {
      if (elapsed < ms) {
        return {phase, ratio: elapsed / ms, remainingMs: ms - elapsed};
      }
      elapsed -= ms;
    }
    return {phase: PHASE.COMPLETED, ratio: 1, remainingMs: 0};
  }

  phaseAt(now) {
    return this.progressAt(now).phase;
  }

  isFinished() {
    return this.cancelled || this.endedAt !== null;
  }

  /** A passenger can cancel until the ride itself has started. */
  canCancelAt(now) {
    return [PHASE.SEARCHING, PHASE.TO_PICKUP, PHASE.ARRIVED].includes(
      this.phaseAt(now),
    );
  }

  complete() {
    return new Trip({...this, endedAt: this.createdAt + TRIP_DURATION_MS});
  }

  cancel(now) {
    return new Trip({...this, cancelled: true, endedAt: now});
  }

  rate(rating) {
    return new Trip({...this, rating});
  }
}
