import React from 'react';
import {Alert, Linking, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useLanguage} from '../i18n/LanguageContext';
import Button from '../components/Button';
import DemoNote from '../components/DemoNote';
import IconBadge from '../components/IconBadge';
import LanguagePicker from '../components/LanguagePicker';
import ScreenHeader from '../components/ScreenHeader';
import {SERVICES} from '../data/services';
import Tap from '../components/Tap';
import {colors} from '../theme';
import {formatIDR} from '../utils/format';

const GITHUB_URL = 'https://github.com/mardiansyahgunting1314';

const TabScreen = ({title, children}) => (
  <View style={styles.screen}>
    <ScreenHeader title={title} />
    <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
  </View>
);

export const ActivityScreen = ({activeTrip, history, onOpenTrip}) => {
  const {t} = useLanguage();
  // A completed trip stays active until it is rated, but is already in history.
  const ongoing = activeTrip?.status === 'completed' ? null : activeTrip;
  return (
    <TabScreen title={t('tabActivity')}>
      {ongoing && (
        <View style={styles.card}>
          <Text style={styles.strong}>
            {t('toPlace', {place: ongoing.to.name})}
          </Text>
          <Text style={[styles.muted, styles.spaced]}>{t('ongoing')}</Text>
          <Button title={t('viewTrip')} onPress={onOpenTrip} />
        </View>
      )}
      {history.map(trip => (
        <View key={trip.id} style={[styles.card, styles.row]}>
          <IconBadge
            icon={SERVICES[trip.serviceId].icon}
            size={44}
            style={styles.image}
          />
          <View style={styles.flex}>
            <Text style={styles.strong}>
              {trip.from.name} → {trip.to.name}
            </Text>
            <Text style={styles.muted}>
              {trip.status === 'cancelled'
                ? t('cancelled')
                : `${t('finished')} · ${formatIDR(trip.quote.total)}`}
              {trip.rating ? ` · ★ ${trip.rating}` : ''}
            </Text>
          </View>
        </View>
      ))}
      {!ongoing && history.length === 0 && (
        <Text style={styles.empty}>{t('noTrips')}</Text>
      )}
    </TabScreen>
  );
};

export const PaymentScreen = ({balance, onTopUp}) => {
  const {t} = useLanguage();
  const topUp = amount => {
    onTopUp(amount);
    Alert.alert(
      t('topUpDone'),
      t('topUpDoneBody', {amount: formatIDR(amount)}),
    );
  };
  return (
    <TabScreen title={t('tabBalance')}>
      <View style={[styles.card, styles.balanceCard]}>
        <Text style={styles.onPrimary}>{t('balance')}</Text>
        <Text style={styles.balance}>{formatIDR(balance)}</Text>
      </View>
      <Text style={styles.strong}>{t('topUp')}</Text>
      <DemoNote style={styles.demo}>{t('topUpDemo')}</DemoNote>
      <View style={styles.amounts}>
        {[20000, 50000, 100000].map(amount => (
          <Tap key={amount} onPress={() => topUp(amount)} style={styles.amount}>
            <Text style={styles.strong}>{formatIDR(amount)}</Text>
          </Tap>
        ))}
      </View>
    </TabScreen>
  );
};

export const InboxScreen = ({messages}) => {
  const {t} = useLanguage();
  return (
    <TabScreen title={t('tabInbox')}>
      {messages.map(({id, title, body, place}) => (
        <View key={id} style={styles.card}>
          <Text style={styles.strong}>{t(title)}</Text>
          <Text style={styles.muted}>{t(body, {place})}</Text>
        </View>
      ))}
    </TabScreen>
  );
};

export const AccountScreen = ({history}) => {
  const {t} = useLanguage();
  const openGitHub = () =>
    Linking.openURL(GITHUB_URL).catch(() =>
      Alert.alert(t('browserError'), GITHUB_URL),
    );
  return (
    <TabScreen title={t('tabAccount')}>
      <View style={styles.card}>
        <Text style={[styles.strong, styles.spaced]}>{t('language')}</Text>
        <LanguagePicker />
      </View>
      <View style={styles.card}>
        <Text style={styles.strong}>{t('demoMode')}</Text>
        <Text style={styles.muted}>{t('demoModeBody')}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.muted}>{t('finishedTrips')}</Text>
        <Text style={styles.strong}>
          {history.filter(trip => trip.status === 'completed').length}
        </Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.strong}>{t('about')}</Text>
        <Text style={styles.muted}>{t('internetNote')}</Text>
        <Text style={styles.muted}>{t('license')}</Text>
        <Text style={styles.muted}>{t('madeBy')}</Text>
        <Tap
          accessibilityRole="link"
          accessibilityLabel={t('openGitHub')}
          onPress={openGitHub}
          style={styles.link}>
          <Text style={styles.linkText}>github.com/mardiansyahgunting1314</Text>
        </Tap>
      </View>
    </TabScreen>
  );
};

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.background},
  content: {padding: 18, width: '100%', maxWidth: 720, alignSelf: 'center'},
  flex: {flex: 1},
  row: {flexDirection: 'row', alignItems: 'center'},
  card: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  image: {marginRight: 12},
  strong: {fontSize: 15, fontWeight: 'bold', color: colors.text},
  muted: {fontSize: 13, color: colors.muted, marginTop: 4},
  spaced: {marginBottom: 12},
  link: {justifyContent: 'center'},
  linkText: {color: colors.primary, textDecorationLine: 'underline'},
  demo: {marginTop: 6, marginBottom: 12},
  empty: {textAlign: 'center', color: colors.muted, marginTop: 40},
  balanceCard: {backgroundColor: colors.primary, padding: 20, marginBottom: 20},
  onPrimary: {color: colors.white},
  balance: {
    color: colors.white,
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 6,
  },
  amounts: {flexDirection: 'row', flexWrap: 'wrap', gap: 10},
  amount: {
    flexGrow: 1,
    paddingHorizontal: 12,
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.white,
  },
});
