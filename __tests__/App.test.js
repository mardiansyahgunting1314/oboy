import React from 'react';
import {Alert, Text} from 'react-native';
import renderer, {act} from 'react-test-renderer';
import OboyStore from '../source/data/OboyStore';
import {TRIP_DURATION_MS} from '../source/domain/Trip';
import OboyApp from '../source/OboyApp';

const storage = {getItem: async () => null, setItem: async () => {}};

describe('OboyApp', () => {
  let app;
  let store;

  const texts = () =>
    app.root
      .findAllByType(Text)
      .map(node => [node.props.children].flat().join(''));

  const hasText = text => texts().some(value => value.includes(text));

  const press = label => {
    const [target] = app.root
      .findAll(
        node =>
          typeof node.props.onPress === 'function' &&
          (node.props.accessibilityLabel === label ||
            node.props.title === label ||
            node.findAll(
              child => child.type === Text && child.props.children === label,
            ).length > 0),
      )
      .slice(-1);
    if (!target) {
      throw new Error(
        `Nothing to press: ${label}. Visible: ${texts().join(' | ')}`,
      );
    }
    expect(target.props.disabled).not.toBe(true);
    act(() => target.props.onPress());
  };

  beforeEach(async () => {
    jest.useFakeTimers();
    jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    store = new OboyStore({storage, random: () => 0});
    await act(async () => {
      app = renderer.create(<OboyApp store={store} />);
    });
  });

  afterEach(() => {
    act(() => app.unmount());
    jest.useRealTimers();
  });

  it('orders a ride from the home screen and finishes it', () => {
    press('Mau ke mana hari ini?');
    press('Bundaran HI');
    press('Monas');
    const quote = store.quote({
      serviceId: 'bike',
      pickupId: 'monas',
      destinationId: 'hi',
    });
    expect(hasText('Promo OBOYBARU')).toBe(true);
    press(
      app.root.findAll(node =>
        node.props.title?.startsWith?.('Pesan OboyBike'),
      )[0].props.title,
    );

    expect(hasText('Mencari driver')).toBe(true);
    act(() => jest.advanceTimersByTime(4500));
    expect(hasText('Driver menuju lokasi jemput')).toBe(true);
    act(() => jest.advanceTimersByTime(10000));
    expect(hasText('Driver sudah tiba')).toBe(true);
    act(() => jest.advanceTimersByTime(TRIP_DURATION_MS));
    expect(hasText('Sampai di tujuan')).toBe(true);

    press('Beri 5 bintang');
    expect(store.state.trips[0].rating).toBe(5);
    expect(store.state.wallet.balance).toBe(50000 - quote.total);

    press('Kembali');
    press('Aktivitas');
    expect(hasText('Monas ke Bundaran HI')).toBe(true);
    press('Pesan, 1 belum dibaca');
    expect(hasText('OboyBike selesai')).toBe(true);
    expect(store.unreadCount).toBe(0);
  });

  it('opens the running trip instead of a second order', () => {
    act(() => {
      store.bookTrip({
        serviceId: 'bike',
        pickupId: 'monas',
        destinationId: 'hi',
        payment: 'cash',
      });
    });
    press('Pesan Car');
    expect(hasText('Mencari driver')).toBe(true);
    press('Batalkan pesanan');
    const buttons = Alert.alert.mock.calls[0][2];
    act(() => buttons.find(button => button.text === 'Ya, batalkan').onPress());
    expect(hasText('Dibatalkan')).toBe(true);
  });

  it('tops up the balance', () => {
    press('Dompet');
    press('Top up');
    press('Rp 100.000');
    press('Tambah Rp 100.000');
    expect(store.state.wallet.balance).toBe(150000);
    expect(hasText('+Rp 100.000')).toBe(true);
  });

  it('saves a new name', () => {
    press('Akun');
    const input = app.root.findAll(
      node => node.props.accessibilityLabel === 'Nama',
    )[0];
    act(() => input.props.onChangeText('  Rani '));
    press('Simpan nama');
    press('Beranda');
    expect(hasText('Rani')).toBe(true);
  });
});
