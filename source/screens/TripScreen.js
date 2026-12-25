import React, {useState} from 'react';
import {Alert, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useLanguage} from '../i18n/LanguageContext';
import Button from '../components/Button';
import DemoNote from '../components/DemoNote';
import ScreenHeader from '../components/ScreenHeader';
import TripMap from '../components/TripMap';
import {canCancel, PHASES} from '../state/tripReducer';
import Tap from '../components/Tap';
import {colors} from '../theme';
import {useScreenLayout} from '../useScreenLayout';
import {formatDecimal, formatIDR} from '../utils/format';

const TripScreen = ({trip, onBack, onCancel, onClose}) => {
  const {t, language} = useLanguage();
  const {twoPane} = useScreenLayout();
  const [rating, setRating] = useState(0);
  const phase = PHASES[trip.status];
  const completed = trip.status === 'completed';

  const confirmCancel = () =>
    Alert.alert(t('cancelTitle'), t('cancelBody'), [
      {text: t('no'), style: 'cancel'},
      {text: t('yesCancel'), style: 'destructive', onPress: onCancel},
    ]);

  const map = (
    <TripMap
      from={trip.from}
      to={trip.to}
      serviceId={trip.serviceId}
      status={trip.status}
      progress={phase ? trip.elapsed / phase.seconds : 1}
      fill={twoPane}
    />
  );

  return (
    <View style={styles.screen}>
      <ScreenHeader title={t('trip')} onBack={onBack} />
      <View style={twoPane ? styles.columns : styles.flex}>
        <ScrollView style={twoPane ? styles.panel : styles.flex}>
          {!twoPane && map}
          <View style={styles.body}>
            <View accessibilityLiveRegion="polite">
              <Text style={styles.title}>{t(trip.status)}</Text>
              <Text style={styles.muted}>{t(`${trip.status}Body`)}</Text>
              <DemoNote style={styles.demo}>{t('tripDemo')}</DemoNote>
            </View>
            {trip.driver && (
              <View style={styles.driver}>
                <View style={styles.avatar}>
                  <Text style={styles.initial}>{trip.driver.name[0]}</Text>
                </View>
                <View style={styles.flex}>
                  <Text style={styles.strong}>
                    {trip.driver.name} · ★{' '}
                    {formatDecimal(trip.driver.rating, language)}
                  </Text>
                  <Text style={styles.muted}>{trip.driver.vehicle}</Text>
                </View>
                <Text style={styles.plate}>{trip.driver.plate}</Text>
              </View>
            )}
            <View style={styles.details}>
              <Text style={styles.muted}>{t('pickupShort')}</Text>
              <Text style={styles.strong}>{trip.from.name}</Text>
              <Text style={[styles.muted, styles.gap]}>{t('destination')}</Text>
              <Text style={styles.strong}>{trip.to.name}</Text>
              <Text style={[styles.muted, styles.gap]}>
                {trip.payment === 'cash' ? t('cash') : t('balance')}
              </Text>
              <Text style={styles.strong}>{formatIDR(trip.quote.total)}</Text>
            </View>
            {completed && (
              <>
                <Text style={styles.rateTitle}>{t('rateDriver')}</Text>
                <View style={styles.stars}>
                  {[1, 2, 3, 4, 5].map(value => (
                    <Tap
                      key={value}
                      accessibilityLabel={t('stars', {count: value})}
                      accessibilityState={{selected: value === rating}}
                      onPress={() => setRating(value)}
                      style={styles.star}>
                      <Text
                        style={[
                          styles.starText,
                          value <= rating && styles.starOn,
                        ]}>
                        ★
                      </Text>
                    </Tap>
                  ))}
                </View>
                <Button
                  title={rating ? t('sendRating') : t('skip')}
                  onPress={() => onClose(rating)}
                />
              </>
            )}
            {canCancel(trip) && (
              <Button
                title={t('cancelOrder')}
                variant="outline"
                onPress={confirmCancel}
              />
            )}
          </View>
        </ScrollView>
        {twoPane && <View style={styles.mapPane}>{map}</View>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.white},
  body: {padding: 18},
  flex: {flex: 1},
  columns: {flex: 1, flexDirection: 'row'},
  panel: {
    width: 400,
    flexGrow: 0,
    flexShrink: 0,
    borderRightWidth: 1,
    borderRightColor: colors.line,
  },
  mapPane: {flex: 1, justifyContent: 'center', backgroundColor: '#e8efe6'},
  title: {fontSize: 20, fontWeight: 'bold', color: colors.text},
  strong: {fontSize: 15, fontWeight: 'bold', color: colors.text},
  muted: {fontSize: 13, color: colors.muted, marginTop: 3},
  demo: {marginTop: 8},
  driver: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    padding: 12,
    borderRadius: 10,
    backgroundColor: colors.primarySoft,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  initial: {color: colors.white, fontSize: 18, fontWeight: 'bold'},
  plate: {fontWeight: 'bold', color: colors.text},
  details: {
    marginVertical: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 10,
  },
  gap: {marginTop: 12},
  rateTitle: {textAlign: 'center', fontWeight: 'bold', color: colors.text},
  stars: {flexDirection: 'row', justifyContent: 'center', marginVertical: 10},
  star: {minWidth: 48, alignItems: 'center', justifyContent: 'center'},
  starText: {fontSize: 34, color: '#cfcfcf'},
  starOn: {color: '#f5a623'},
});

export default TripScreen;
