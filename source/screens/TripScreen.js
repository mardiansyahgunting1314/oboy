import React, {Component} from 'react';
import {Alert, ScrollView, StyleSheet, Text, View} from 'react-native';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import Header from '../components/Header';
import StarRating from '../components/StarRating';
import TripMap from '../components/TripMap';
import {findPlace} from '../data/places';
import {formatDateTime, formatDistance, formatRupiah} from '../domain/format';
import {findService} from '../domain/RideService';
import {PAYMENT, PHASE} from '../domain/Trip';
import {colors} from '../theme';
import {phaseText} from '../ui/phaseText';
import runAction from '../ui/runAction';

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.surface},
  content: {padding: 18},
  title: {fontSize: 20, fontWeight: 'bold', color: colors.text},
  body: {marginTop: 4, color: colors.muted, fontSize: 14},
  driver: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    padding: 14,
    borderRadius: 12,
    backgroundColor: colors.background,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  initial: {color: 'white', fontSize: 20, fontWeight: 'bold'},
  grow: {flex: 1},
  name: {fontSize: 16, fontWeight: 'bold', color: colors.text},
  plate: {fontSize: 15, fontWeight: 'bold', color: colors.text},
  section: {marginTop: 20},
  row: {flexDirection: 'row', justifyContent: 'space-between', marginTop: 8},
  label: {color: colors.muted, marginRight: 16},
  value: {flex: 1, textAlign: 'right', color: colors.text},
  total: {fontWeight: 'bold', fontSize: 17},
  rating: {marginTop: 22, alignItems: 'center'},
  button: {marginTop: 20},
});

export default class TripScreen extends Component {
  confirmCancel = () => {
    Alert.alert('Batalkan pesanan?', 'Pembatalan tidak dikenai biaya.', [
      {text: 'Tidak', style: 'cancel'},
      {
        text: 'Ya, batalkan',
        style: 'destructive',
        onPress: () => runAction(() => this.props.store.cancelTrip()),
      },
    ]);
  };

  renderDriver({driver}) {
    return (
      <View style={styles.driver}>
        <View style={styles.avatar}>
          <Text style={styles.initial}>{driver.name[0]}</Text>
        </View>
        <View style={styles.grow}>
          <Text style={styles.name}>{driver.name}</Text>
          <Text style={styles.body}>{driver.model}</Text>
        </View>
        <View>
          <Text style={styles.plate}>{driver.plate}</Text>
          <Text style={[styles.body, styles.value]}>★ {driver.rating}</Text>
        </View>
      </View>
    );
  }

  renderRow(label, value, isTotal) {
    return (
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[styles.value, isTotal && styles.total]}>{value}</Text>
      </View>
    );
  }

  renderDetails(trip) {
    return (
      <View style={styles.section}>
        {this.renderRow('Layanan', findService(trip.serviceId).name)}
        {this.renderRow('Waktu pesan', formatDateTime(trip.createdAt))}
        {this.renderRow('Jemput', findPlace(trip.pickupId).name)}
        {this.renderRow('Tujuan', findPlace(trip.destinationId).name)}
        {trip.itemNote !== '' && this.renderRow('Barang', trip.itemNote)}
        {this.renderRow('Jarak', formatDistance(trip.distanceKm))}
        {this.renderRow('Tarif', formatRupiah(trip.fare))}
        {trip.discount > 0 &&
          this.renderRow('Diskon', formatRupiah(-trip.discount))}
        {this.renderRow(
          'Pembayaran',
          trip.payment === PAYMENT.BALANCE ? 'Saldo Oboy' : 'Tunai',
        )}
        {this.renderRow(
          'Total',
          formatRupiah(trip.cancelled ? 0 : trip.total),
          true,
        )}
      </View>
    );
  }

  renderActions(trip, phase) {
    const {store, replace} = this.props;
    if (!trip.isFinished()) {
      return (
        trip.canCancelAt(Date.now()) && (
          <Button
            variant="danger"
            title="Batalkan pesanan"
            onPress={this.confirmCancel}
            style={styles.button}
          />
        )
      );
    }
    const {serviceId, pickupId, destinationId} = trip;
    return (
      <>
        {phase === PHASE.COMPLETED && (
          <View style={styles.rating}>
            <Text style={styles.name}>
              {trip.rating
                ? 'Terima kasih atas penilaiannya'
                : `Nilai ${trip.driver.name}`}
            </Text>
            <StarRating
              value={trip.rating}
              onChange={rating => store.rateTrip(trip.id, rating)}
            />
          </View>
        )}
        <Button
          title="Pesan lagi"
          onPress={() =>
            replace('booking', {serviceId, pickupId, destinationId})
          }
          style={styles.button}
        />
      </>
    );
  }

  render() {
    const {store, params, goBack} = this.props;
    const trip = store.findTrip(params.tripId);
    if (!trip) {
      return (
        <View style={styles.screen}>
          <Header title="Perjalanan" onBack={goBack} />
          <EmptyState
            title="Perjalanan tidak ditemukan"
            body="Datanya mungkin sudah dihapus."
          />
        </View>
      );
    }
    const phase = trip.phaseAt(Date.now());
    const status = phaseText(phase);
    return (
      <View style={styles.screen}>
        <Header title="Perjalanan" onBack={goBack} />
        <TripMap
          trip={trip}
          phase={phase}
          pickup={findPlace(trip.pickupId)}
          destination={findPlace(trip.destinationId)}
        />
        <ScrollView contentContainerStyle={styles.content}>
          <Text accessibilityLiveRegion="polite" style={styles.title}>
            {status.title}
          </Text>
          <Text style={styles.body}>{status.body}</Text>
          {phase !== PHASE.SEARCHING &&
            phase !== PHASE.CANCELLED &&
            this.renderDriver(trip)}
          {this.renderActions(trip, phase)}
          {this.renderDetails(trip)}
        </ScrollView>
      </View>
    );
  }
}
