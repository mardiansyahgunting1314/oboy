import {DRIVERS} from '../data/services';

// Seconds each simulated phase lasts, and the phase that follows it.
export const PHASES = {
  searching: {seconds: 3, next: 'pickup'},
  pickup: {seconds: 8, next: 'arrived'},
  arrived: {seconds: 3, next: 'riding'},
  riding: {seconds: 12, next: 'completed'},
};

export const canCancel = trip =>
  ['searching', 'pickup', 'arrived'].includes(trip.status);

export const initialState = {
  balance: 50000,
  activeTrip: null,
  history: [],
  // title and body are dictionary keys, so old messages follow the language.
  messages: [
    {
      id: 'welcome',
      title: 'welcome',
      body: 'inboxWelcomeBody',
    },
  ],
  nextId: 1,
};

const finishTrip = (state, trip, message) => ({
  ...state,
  history: [trip, ...state.history],
  messages: [{id: `trip-${trip.id}`, ...message}, ...state.messages],
});

const tick = state => {
  const trip = state.activeTrip;
  const phase = trip && PHASES[trip.status];
  if (!phase) {
    return state;
  }
  const elapsed = trip.elapsed + 1;
  if (elapsed < phase.seconds) {
    return {...state, activeTrip: {...trip, elapsed}};
  }

  const next = {...trip, status: phase.next, elapsed: 0};
  if (next.status === 'pickup') {
    const drivers = DRIVERS[trip.serviceId];
    next.driver = drivers[trip.id % drivers.length];
  }
  if (next.status !== 'completed') {
    return {...state, activeTrip: next};
  }
  const paid = trip.payment === 'balance' ? trip.quote.total : 0;
  return {
    ...finishTrip(state, next, {
      title: 'inboxCompleted',
      body: 'inboxCompletedBody',
      place: trip.to.name,
    }),
    balance: state.balance - paid,
    activeTrip: next,
  };
};

export const tripReducer = (state, action) => {
  switch (action.type) {
    case 'TOP_UP':
      return {...state, balance: state.balance + action.amount};
    case 'BOOK': {
      const {serviceId, from, to, quote, payment} = action;
      const tooExpensive = payment === 'balance' && quote.total > state.balance;
      if (state.activeTrip || tooExpensive || from.id === to.id) {
        return state;
      }
      return {
        ...state,
        nextId: state.nextId + 1,
        activeTrip: {
          id: state.nextId,
          serviceId,
          from,
          to,
          quote,
          payment,
          status: 'searching',
          elapsed: 0,
          driver: null,
        },
      };
    }
    case 'TICK':
      return tick(state);
    case 'CANCEL': {
      if (!state.activeTrip || !canCancel(state.activeTrip)) {
        return state;
      }
      const cancelled = {...state.activeTrip, status: 'cancelled'};
      return {
        ...finishTrip(state, cancelled, {
          title: 'inboxCancelled',
          body: 'inboxCancelledBody',
          place: cancelled.to.name,
        }),
        activeTrip: null,
      };
    }
    // Closes a completed trip; rating is 0 when the rider skips it.
    case 'CLOSE_TRIP': {
      const trip = state.activeTrip;
      if (!trip || trip.status !== 'completed') {
        return state;
      }
      return {
        ...state,
        activeTrip: null,
        history: state.history.map(item =>
          item.id === trip.id ? {...item, rating: action.rating} : item,
        ),
      };
    }
    default:
      return state;
  }
};
