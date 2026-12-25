import React, {PureComponent} from 'react';
import {FlatList, Image, Pressable, StyleSheet, Text, View} from 'react-native';
import icons from '../assets/icons';
import EmptyState from '../components/EmptyState';
import Header from '../components/Header';
import {findPlace} from '../data/places';
import {formatDateTime, formatRupiah} from '../domain/format';
import {colors} from '../theme';
import {phaseText} from '../ui/phaseText';

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.surface},
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  icon: {width: 44, height: 44, borderRadius: 22, marginRight: 12},
  grow: {flex: 1, marginRight: 10},
  title: {fontSize: 15, fontWeight: 'bold', color: colors.text},
  info: {marginTop: 3, fontSize: 12, color: colors.muted},
  price: {fontSize: 15, fontWeight: 'bold', color: colors.text},
});

export default class ActivityScreen extends PureComponent {
  renderItem = ({item: trip}) => (
    <Pressable
      accessibilityRole="button"
      onPress={() => this.props.navigate('trip', {tripId: trip.id})}
      style={styles.item}>
      <Image
        fadeDuration={0}
        source={icons[trip.serviceId]}
        style={styles.icon}
      />
      <View style={styles.grow}>
        <Text style={styles.title}>
          {findPlace(trip.pickupId).name} ke{' '}
          {findPlace(trip.destinationId).name}
        </Text>
        <Text style={styles.info}>
          {formatDateTime(trip.createdAt)} ·{' '}
          {phaseText(trip.phaseAt(Date.now())).title}
        </Text>
      </View>
      <Text style={styles.price}>
        {formatRupiah(trip.cancelled ? 0 : trip.total)}
      </Text>
    </Pressable>
  );

  render() {
    const {activeTrip, trips} = this.props.store.state;
    return (
      <View style={styles.screen}>
        <Header title="Aktivitas" />
        <FlatList
          data={activeTrip ? [activeTrip, ...trips] : trips}
          keyExtractor={trip => trip.id}
          renderItem={this.renderItem}
          ListEmptyComponent={
            <EmptyState
              title="Belum ada perjalanan"
              body="Pesan Bike, Car, atau Send dari Beranda. Riwayatnya muncul di sini."
            />
          }
        />
      </View>
    );
  }
}
