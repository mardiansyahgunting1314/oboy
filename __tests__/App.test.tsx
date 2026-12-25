/**
 * @format
 */

import 'react-native';
import React from 'react';
import {Alert, Dimensions, Linking} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import App from '../App';

import {afterEach, beforeEach, expect, it, jest} from '@jest/globals';

// Note: test renderer must be required after react-native.
import renderer, {act} from 'react-test-renderer';

let app: renderer.ReactTestRenderer;

const text = () => JSON.stringify(app.toJSON());
const press = (label: string) => {
  const target = app.root.findAll(
    node =>
      typeof node.props.onPress === 'function' &&
      (node.props.accessibilityLabel === label || node.props.title === label),
  )[0];
  if (!target) {
    throw new Error(`Tombol tidak ditemukan: ${label}`);
  }
  act(() => target.props.onPress());
};
const wait = (seconds: number) => {
  for (let i = 0; i < seconds; i++) {
    act(() => {
      jest.advanceTimersByTime(1000);
    });
  }
};
const chooseRoute = (destination: string) => {
  press('Bike');
  press('Stasiun Gambir');
  press(destination);
};

const resize = (width: number, height: number) =>
  act(() =>
    Dimensions.set({window: {width, height, scale: 2, fontScale: 1}} as any),
  );

const launch = async () => {
  await act(async () => {
    app = renderer.create(<App />);
  });
  // Saved language, then the intro flag, are read one after the other.
  for (let i = 0; i < 20 && !(app.toJSON() as any)?.children; i++) {
    await act(async () => {});
  }
};

beforeEach(async () => {
  jest.useFakeTimers();
  // Jest defaults to a tablet-sized window.
  resize(390, 844);
  await AsyncStorage.clear();
  await AsyncStorage.setItem('oboy.language', 'id');
  await launch();
  press('Mulai');
});

afterEach(() => {
  act(() => app.unmount());
  jest.restoreAllMocks();
  jest.useRealTimers();
});

it('completes a bike trip, charges the balance and stores the rating', () => {
  chooseRoute('Monas');
  press('Pesan · IDR 8.000');
  expect(text()).toContain('Mencari driver');
  wait(3);
  expect(text()).toContain('Driver menuju lokasi jemput');
  press('Kembali');
  expect(text()).toContain('Lihat');
  wait(23);
  press('Bike');
  expect(text()).toContain('Anda sudah tiba!');
  press('5 bintang');
  press('Kirim penilaian');
  expect(text()).toContain('Selesai');
  expect(text()).toContain('★ 5');
  press('Saldo');
  expect(text()).toContain('IDR 42.000');
});

it('cancels a trip without charging', () => {
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  chooseRoute('Monas');
  press('Pesan · IDR 8.000');
  press('Batalkan pesanan');
  const buttons = alert.mock.calls[0][2]!;
  act(() => buttons[1].onPress!());
  expect(text()).toContain('IDR 50.000');
  press('Aktivitas');
  expect(text()).toContain('Dibatalkan');
});

it('blocks a balance payment above the balance but allows cash', () => {
  chooseRoute('Taman Mini Indonesia Indah');
  press('Oboy Car, IDR 82.800');
  const order = () =>
    app.root.findAll(node => /^Pesan · /.test(node.props.title ?? ''))[0];
  expect(order().props.disabled).toBe(true);
  press('Pakai Tunai');
  expect(order().props.disabled).toBe(false);
});

it('shows the intro only on the first launch', async () => {
  expect(text()).not.toContain('Selamat datang di Oboy');
  act(() => app.unmount());
  await launch();
  expect(text()).toContain('Saldo Oboy');
  act(() => app.unmount());
  await AsyncStorage.clear();
  await AsyncStorage.setItem('oboy.language', 'id');
  await launch();
  expect(text()).toContain('Selamat datang di Oboy');
  expect(text()).toContain('Open source');
});

it('credits the author and opens GitHub from Account', () => {
  const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
  press('Akun');
  expect(text()).toContain('Dibuat oleh Mardiansyah Gunting');
  press('Buka GitHub');
  expect(open).toHaveBeenCalledWith(
    'https://github.com/mardiansyahgunting1314',
  );
});

it('shows the drawn map until an OpenStreetMap tile loads', () => {
  chooseRoute('Monas');
  const map = app.root.findAll(node => node.props.testID === 'trip-map')[0];
  act(() =>
    map.props.onLayout({nativeEvent: {layout: {width: 360, height: 230}}}),
  );
  const tile = () =>
    app.root.findAll(node =>
      node.props.source?.uri?.startsWith('https://tile.openstreetmap.org/'),
    )[0];
  act(() => tile().props.onError());
  wait(11);
  expect(text()).toContain('Peta offline');
  act(() => tile().props.onLoad());
  expect(text()).not.toContain('Peta offline');
  expect(text()).toContain('© OpenStreetMap contributors');
});

it('puts the map beside the order on tablets and keeps the trip on rotation', () => {
  const sideMaps = () => app.root.findAll(node => node.props.fill === true);
  resize(800, 1280);
  press('Bike');
  expect(text()).toContain('untuk melihat peta');
  press('Stasiun Gambir');
  press('Monas');
  expect(sideMaps().length).toBeGreaterThan(0);
  press('Pesan · IDR 8.000');
  resize(1280, 800);
  expect(text()).toContain('Mencari driver');
  expect(sideMaps().length).toBeGreaterThan(0);
  resize(844, 390);
  expect(text()).toContain('Mencari driver');
  expect(sideMaps().length).toBeGreaterThan(0);
  resize(390, 844);
  expect(text()).toContain('Mencari driver');
  expect(sideMaps()).toHaveLength(0);
});

it('keeps the chosen route and the order button when a phone rotates', () => {
  chooseRoute('Monas');
  resize(844, 390);
  resize(390, 844);
  resize(844, 390);
  press('Pesan · IDR 8.000');
  expect(text()).toContain('Mencari driver');
});

it('switches language at once, remembers it and keeps the trip running', async () => {
  chooseRoute('Monas');
  press('Pesan · IDR 8.000');
  press('Kembali');
  press('Akun');
  press('English');
  expect(text()).toContain('Made by Mardiansyah Gunting');
  expect(text()).toContain('Finding a driver');
  wait(3);
  expect(text()).toContain('Driver on the way');
  press('Inbox');
  expect(text()).toContain('Welcome to Oboy');
  await act(async () => {});
  act(() => app.unmount());
  await launch();
  expect(text()).toContain('Where to?');
});

it('says so when the ride starts before the cancellation is confirmed', () => {
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  chooseRoute('Monas');
  press('Pesan · IDR 8.000');
  press('Batalkan pesanan');
  const confirm = alert.mock.calls[0][2]![1].onPress!;
  wait(15);
  act(() => confirm());
  expect(alert.mock.calls[1][0]).toBe('Perjalanan sudah dimulai');
  expect(text()).toContain('Dalam perjalanan');
});
