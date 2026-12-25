import {expect, it} from '@jest/globals';
import {
  dictionary,
  languageForLocale,
  translate,
} from '../source/i18n/dictionary';
import {initialState, tripReducer} from '../source/state/tripReducer';
import {fareForDistance} from '../source/utils/fare';
import {formatIDR, greeting} from '../source/utils/format';
import {pointOnRoute} from '../source/utils/route';
import {fitZoom, toWorld, visibleTiles} from '../source/utils/tiles';

const order = {
  type: 'BOOK',
  serviceId: 'bike',
  from: {id: 'a', name: 'A'},
  to: {id: 'b', name: 'B'},
  quote: {total: 20000},
};
const ride = (state, seconds) =>
  Array.from({length: seconds}).reduce(
    current => tripReducer(current, {type: 'TICK'}),
    state,
  );

it('calculates minimum, distance and capped promo fares', () => {
  expect(fareForDistance('bike', 1)).toEqual({
    fare: 10000,
    discount: 2000,
    total: 8000,
  });
  expect(fareForDistance('bike', 4.1).fare).toBe(10500);
  expect(fareForDistance('bike', 20)).toEqual({
    fare: 50000,
    discount: 5000,
    total: 45000,
  });
});

it('does not charge the balance for a cash trip, and charges only once', () => {
  const cash = tripReducer(initialState, {...order, payment: 'cash'});
  expect(ride(cash, 40).balance).toBe(50000);
  const balance = tripReducer(initialState, {...order, payment: 'balance'});
  expect(ride(balance, 40).balance).toBe(30000);
  expect(ride(balance, 40).history).toHaveLength(1);
});

it('refuses cancelling once the ride has started', () => {
  const riding = ride(
    tripReducer(initialState, {...order, payment: 'cash'}),
    14,
  );
  expect(riding.activeTrip.status).toBe('riding');
  expect(tripReducer(riding, {type: 'CANCEL'})).toBe(riding);
});

it('formats money and greetings', () => {
  expect(formatIDR(1250000)).toBe('IDR 1.250.000');
  expect([5, 12, 16, 22].map(greeting)).toEqual([
    'morning',
    'afternoon',
    'evening',
    'night',
  ]);
});

it('starts and ends on the route pins', () => {
  const a = {x: 0.8, y: 0.2};
  const b = {x: 0.2, y: 0.8};
  expect(pointOnRoute(a, b, 0)).toEqual(a);
  const end = pointOnRoute(a, b, 1);
  expect(end.x).toBeCloseTo(b.x);
  expect(end.y).toBeCloseTo(b.y);
});

it('finds the right map tiles and covers the whole view', () => {
  // Reference: Monas is in tile 13/6526/4236 (slippy map formula).
  const monas = toWorld({lat: -6.1754, lng: 106.8272}, 13);
  expect([Math.floor(monas.x / 256), Math.floor(monas.y / 256)]).toEqual([
    6526, 4236,
  ]);
  expect(visibleTiles({x: 256, y: 256}, 13, 512, 256)).toHaveLength(2);
  const a = {lat: -6.1767, lng: 106.8306};
  const b = {lat: -6.3024, lng: 106.8952};
  expect(fitZoom(a, b, 360, 230)).toBeLessThan(fitZoom(a, a, 360, 230));
});

it('has the same keys and placeholders in both languages', () => {
  const {id, en} = dictionary;
  const params = text => (text.match(/\{\w+\}/g) || []).sort();
  expect(Object.keys(en).sort()).toEqual(Object.keys(id).sort());
  Object.keys(id).forEach(key =>
    expect(params(en[key])).toEqual(params(id[key])),
  );
  expect(translate('en', 'toPlace', {place: 'Monas'})).toBe('To Monas');
});

it('follows the phone language, with English for everything but Indonesian', () => {
  expect(
    ['id_ID', 'in_ID', 'id', 'en_US', 'ms_MY', undefined].map(
      languageForLocale,
    ),
  ).toEqual(['id', 'id', 'id', 'en', 'en', 'en']);
});
