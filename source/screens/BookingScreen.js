import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import Button from '../components/Button';
import DemoNote from '../components/DemoNote';
import IconBadge from '../components/IconBadge';
import ScreenHeader from '../components/ScreenHeader';
import TripMap from '../components/TripMap';
import {PLACES} from '../data/places';
import {SERVICES} from '../data/services';
import Tap from '../components/Tap';
import {colors} from '../theme';
import {useScreenLayout} from '../useScreenLayout';
import {quoteTrip} from '../utils/fare';
import {formatIDR, formatKm} from '../utils/format';

const LocationField = ({label, place, active, onPress}) => (
  <Tap
    accessibilityLabel={`${label}: ${place ? place.name : 'belum dipilih'}`}
    onPress={onPress}
    style={[styles.field, active && styles.selected]}>
    <Text style={styles.muted}>{label}</Text>
    <Text style={styles.strong}>{place ? place.name : 'Pilih lokasi'}</Text>
  </Tap>
);

const PlacePicker = ({excludedId, onSelect}) => {
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const places = PLACES.filter(
    place =>
      place.id !== excludedId &&
      `${place.name} ${place.area}`.toLowerCase().includes(needle),
  );
  return (
    <View style={styles.section}>
      <TextInput
        accessibilityLabel="Cari lokasi"
        placeholder="Cari lokasi"
        placeholderTextColor={colors.muted}
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        style={styles.input}
      />
      {places.map(place => (
        <Tap
          key={place.id}
          accessibilityLabel={place.name}
          onPress={() => onSelect(place)}
          style={styles.place}>
          <Text style={styles.strong}>{place.name}</Text>
          <Text style={styles.muted}>{place.area}</Text>
        </Tap>
      ))}
      {places.length === 0 && (
        <Text style={styles.empty}>
          Lokasi tidak ditemukan. Coba kata lain, misalnya Monas.
        </Text>
      )}
    </View>
  );
};

const PAYMENTS = [
  {id: 'balance', title: 'Saldo Oboy'},
  {id: 'cash', title: 'Tunai'},
];

const BookingScreen = ({initialService, balance, onBack, onBook}) => {
  const [locations, setLocations] = useState({from: null, to: null});
  const [editing, setEditing] = useState('from');
  const [serviceId, setServiceId] = useState(initialService);
  const [payment, setPayment] = useState('balance');
  const {from, to} = locations;
  const {twoPane, short} = useScreenLayout();

  const selectPlace = place => {
    const next = {...locations, [editing]: place};
    setLocations(next);
    setEditing(!next.from ? 'from' : !next.to ? 'to' : null);
  };

  const ready = from && to && !editing;
  const quote = ready ? quoteTrip(serviceId, from, to) : null;
  const insufficient = ready && payment === 'balance' && quote.total > balance;

  const map = ready && (
    <TripMap from={from} to={to} serviceId={serviceId} fill={twoPane} />
  );

  const footer = ready && (
    <View style={styles.footer}>
      <Text style={styles.strong}>
        {from.name} → {to.name}
      </Text>
      <Text style={insufficient ? styles.error : styles.summary}>
        {insufficient
          ? 'Saldo tidak cukup. Pilih Tunai atau top up dulu.'
          : `Jarak ${formatKm(quote.km)} · hemat ${formatIDR(quote.discount)}`}
      </Text>
      <DemoNote style={styles.demo}>
        Simulasi: tidak ada driver sungguhan.
      </DemoNote>
      <Button
        title={`Pesan · ${formatIDR(quote.total)}`}
        disabled={insufficient}
        onPress={() => onBook({serviceId, from, to, quote, payment})}
      />
    </View>
  );

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Pesan perjalanan" onBack={onBack} />
      <View style={twoPane ? styles.columns : styles.flex}>
        <View style={twoPane ? styles.panel : styles.flex}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.content}>
            <View style={styles.section}>
              <LocationField
                label="Jemput di"
                place={from}
                active={editing === 'from'}
                onPress={() => setEditing('from')}
              />
              <LocationField
                label="Tujuan"
                place={to}
                active={editing === 'to'}
                onPress={() => setEditing('to')}
              />
            </View>
            {editing && (
              <PlacePicker
                key={editing}
                excludedId={(editing === 'from' ? to : from)?.id}
                onSelect={selectPlace}
              />
            )}
            {ready && (
              <>
                {!twoPane && map}
                <View style={styles.section}>
                  <Text style={styles.heading}>Pilih kendaraan</Text>
                  {Object.values(SERVICES).map(service => {
                    const option = quoteTrip(service.id, from, to);
                    const selected = service.id === serviceId;
                    return (
                      <Tap
                        key={service.id}
                        accessibilityRole="radio"
                        accessibilityLabel={`${service.title}, ${formatIDR(
                          option.total,
                        )}`}
                        accessibilityState={{checked: selected}}
                        onPress={() => setServiceId(service.id)}
                        style={[styles.option, selected && styles.selected]}>
                        <IconBadge
                          icon={service.icon}
                          size={46}
                          style={styles.optionImage}
                        />
                        <View style={styles.flex}>
                          <Text style={styles.strong}>{service.title}</Text>
                          <Text style={styles.muted}>
                            {service.capacity} · {option.minutes} menit
                          </Text>
                        </View>
                        <View style={styles.price}>
                          <Text style={styles.strong}>
                            {formatIDR(option.total)}
                          </Text>
                          <Text style={styles.oldPrice}>
                            {formatIDR(option.fare)}
                          </Text>
                        </View>
                      </Tap>
                    );
                  })}
                  <Text style={styles.heading}>Pembayaran</Text>
                  <View style={styles.payments}>
                    {PAYMENTS.map(({id, title}) => (
                      <Tap
                        key={id}
                        accessibilityRole="radio"
                        accessibilityLabel={title}
                        accessibilityState={{checked: payment === id}}
                        onPress={() => setPayment(id)}
                        style={[
                          styles.field,
                          styles.flex,
                          payment === id && styles.selected,
                        ]}>
                        <Text style={styles.strong}>{title}</Text>
                        <Text style={styles.muted}>
                          {id === 'balance'
                            ? formatIDR(balance)
                            : 'Bayar ke driver'}
                        </Text>
                      </Tap>
                    ))}
                  </View>
                </View>
              </>
            )}
            {short && footer}
          </ScrollView>
          {!short && footer}
        </View>
        {twoPane && (
          <View style={styles.mapPane}>
            {map || (
              <Text style={styles.mapHint}>
                Pilih lokasi jemput dan tujuan untuk melihat peta.
              </Text>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.white},
  content: {paddingBottom: 24},
  flex: {flex: 1},
  columns: {flex: 1, flexDirection: 'row'},
  panel: {
    width: 400,
    borderRightWidth: 1,
    borderRightColor: colors.line,
  },
  mapPane: {flex: 1, justifyContent: 'center', backgroundColor: '#e8efe6'},
  mapHint: {textAlign: 'center', color: colors.text, padding: 24},
  section: {paddingHorizontal: 18, paddingTop: 14, paddingBottom: 6},
  field: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  selected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  strong: {fontSize: 15, fontWeight: 'bold', color: colors.text},
  muted: {fontSize: 13, color: colors.muted, marginVertical: 2},
  input: {
    backgroundColor: colors.background,
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 48,
    color: colors.text,
  },
  place: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  empty: {textAlign: 'center', color: colors.muted, marginTop: 24},
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 10,
    marginTop: 4,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  optionImage: {marginRight: 12},
  price: {alignItems: 'flex-end'},
  oldPrice: {
    fontSize: 12,
    color: colors.muted,
    textDecorationLine: 'line-through',
  },
  payments: {flexDirection: 'row', gap: 10},
  footer: {
    padding: 18,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.white,
  },
  demo: {marginBottom: 10},
  summary: {color: colors.muted, marginBottom: 10},
  error: {color: colors.danger, marginBottom: 10},
});

export default BookingScreen;
