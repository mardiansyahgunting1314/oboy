import React from 'react';
import {Alert, Linking, ScrollView, StyleSheet, Text, View} from 'react-native';
import Button from '../components/Button';
import DemoNote from '../components/DemoNote';
import IconBadge from '../components/IconBadge';
import ScreenHeader from '../components/ScreenHeader';
import {SERVICES} from '../data/services';
import Tap from '../components/Tap';
import {colors} from '../theme';
import {formatIDR} from '../utils/format';

const GITHUB_URL = 'https://github.com/mardiansyahgunting1314';

const openGitHub = () =>
  Linking.openURL(GITHUB_URL).catch(() =>
    Alert.alert('Tidak bisa membuka browser', GITHUB_URL),
  );

const TabScreen = ({title, children}) => (
  <View style={styles.screen}>
    <ScreenHeader title={title} />
    <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
  </View>
);

export const ActivityScreen = ({activeTrip, history, onOpenTrip}) => {
  // A completed trip stays active until it is rated, but is already in history.
  const ongoing = activeTrip?.status === 'completed' ? null : activeTrip;
  return (
    <TabScreen title="Aktivitas">
      {ongoing && (
        <View style={styles.card}>
          <Text style={styles.strong}>Menuju {ongoing.to.name}</Text>
          <Text style={[styles.muted, styles.spaced]}>Sedang berlangsung</Text>
          <Button title="Lihat perjalanan" onPress={onOpenTrip} />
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
                ? 'Dibatalkan'
                : `Selesai · ${formatIDR(trip.quote.total)}`}
              {trip.rating ? ` · ★ ${trip.rating}` : ''}
            </Text>
          </View>
        </View>
      ))}
      {!ongoing && history.length === 0 && (
        <Text style={styles.empty}>
          Belum ada perjalanan. Pesan Bike atau Car dari Beranda.
        </Text>
      )}
    </TabScreen>
  );
};

export const PaymentScreen = ({balance, onTopUp}) => {
  const topUp = amount => {
    onTopUp(amount);
    Alert.alert(
      'Top up berhasil',
      `Saldo demo bertambah ${formatIDR(amount)}.`,
    );
  };
  return (
    <TabScreen title="Saldo">
      <View style={[styles.card, styles.balanceCard]}>
        <Text style={styles.onPrimary}>Saldo Oboy</Text>
        <Text style={styles.balance}>{formatIDR(balance)}</Text>
      </View>
      <Text style={styles.strong}>Top up</Text>
      <DemoNote style={styles.demo}>
        Saldo demo, tidak ada uang sungguhan.
      </DemoNote>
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

export const InboxScreen = ({messages}) => (
  <TabScreen title="Pesan">
    {messages.map(({id, title, body}) => (
      <View key={id} style={styles.card}>
        <Text style={styles.strong}>{title}</Text>
        <Text style={styles.muted}>{body}</Text>
      </View>
    ))}
  </TabScreen>
);

export const AccountScreen = ({history}) => (
  <TabScreen title="Akun">
    <View style={styles.card}>
      <Text style={styles.strong}>Mode demo</Text>
      <Text style={styles.muted}>
        Tanpa login. Pesanan dan saldo hanya simulasi.
      </Text>
    </View>
    <View style={styles.card}>
      <Text style={styles.muted}>Perjalanan selesai</Text>
      <Text style={styles.strong}>
        {history.filter(trip => trip.status === 'completed').length}
      </Text>
    </View>
    <View style={styles.card}>
      <Text style={styles.strong}>Tentang Oboy</Text>
      <Text style={styles.muted}>
        Tanpa login. Internet hanya dipakai untuk memuat peta.
      </Text>
      <Text style={styles.muted}>Open source, lisensi MIT</Text>
      <Text style={styles.muted}>Dibuat oleh Mardiansyah Gunting</Text>
      <Tap
        accessibilityRole="link"
        accessibilityLabel="Buka GitHub"
        onPress={openGitHub}
        style={styles.link}>
        <Text style={styles.linkText}>github.com/mardiansyahgunting1314</Text>
      </Tap>
    </View>
  </TabScreen>
);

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
