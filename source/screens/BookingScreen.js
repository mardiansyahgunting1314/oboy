import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import {useLanguage} from '../i18n/LanguageContext';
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
import {formatIDR, formatDecimal} from '../utils/format';

const LocationField = ({label, place, active, onPress}) => {
  const {t} = useLanguage();
  return (
    <Tap
      accessibilityLabel={`${label}: ${place ? place.name : t('notChosen')}`}
      onPress={onPress}
      style={[styles.field, active && styles.selected]}>
      <Text style={styles.muted}>{label}</Text>
      <Text style={styles.strong}>
        {place ? place.name : t('chooseLocation')}
      </Text>
    </Tap>
  );
};

const PlacePicker = ({excludedId, onSelect}) => {
  const {t} = useLanguage();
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
        accessibilityLabel={t('searchLocation')}
        placeholder={t('searchLocation')}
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
        <Text style={styles.empty}>{t('locationNotFound')}</Text>
      )}
    </View>
  );
};

const PAYMENTS = [
  {id: 'balance', title: 'balance'},
  {id: 'cash', title: 'cash'},
];

const BookingScreen = ({initialService, balance, onBack, onBook}) => {
  const {t, language} = useLanguage();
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
          ? t('insufficient')
          : t('summary', {
              distance: `${formatDecimal(quote.km, language)} km`,
              amount: formatIDR(quote.discount),
            })}
      </Text>
      <DemoNote style={styles.demo}>{t('bookingDemo')}</DemoNote>
      {insufficient && (
        <Tap
          accessibilityLabel={t('useCash')}
          onPress={() => setPayment('cash')}
          style={styles.useCash}>
          <Text style={styles.useCashText}>{t('useCash')}</Text>
        </Tap>
      )}
      <Button
        title={t('order', {amount: formatIDR(quote.total)})}
        disabled={insufficient}
        onPress={() => onBook({serviceId, from, to, quote, payment})}
      />
    </View>
  );

  return (
    <View style={styles.screen}>
      <ScreenHeader title={t('bookTrip')} onBack={onBack} />
      <View style={twoPane ? styles.columns : styles.flex}>
        <View style={twoPane ? styles.panel : styles.flex}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.content}>
            <View style={styles.section}>
              <LocationField
                label={t('pickupAt')}
                place={from}
                active={editing === 'from'}
                onPress={() => setEditing('from')}
              />
              <LocationField
                label={t('destination')}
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
                  <Text style={styles.heading}>{t('chooseVehicle')}</Text>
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
                            {t(service.capacity)} ·{' '}
                            {t('minutes', {count: option.minutes})}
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
                  <Text style={styles.heading}>{t('payment')}</Text>
                  <View style={styles.payments}>
                    {PAYMENTS.map(({id, title}) => (
                      <Tap
                        key={id}
                        accessibilityRole="radio"
                        accessibilityLabel={t(title)}
                        accessibilityState={{checked: payment === id}}
                        onPress={() => setPayment(id)}
                        style={[
                          styles.field,
                          styles.flex,
                          payment === id && styles.selected,
                        ]}>
                        <Text style={styles.strong}>{t(title)}</Text>
                        <Text style={styles.muted}>
                          {id === 'balance'
                            ? formatIDR(balance)
                            : t('payDriver')}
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
            {map || <Text style={styles.mapHint}>{t('mapHint')}</Text>}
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
  useCash: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  useCashText: {fontSize: 16, fontWeight: 'bold', color: colors.primary},
  summary: {color: colors.muted, marginBottom: 10},
  error: {color: colors.danger, marginBottom: 10},
});

export default BookingScreen;
