import React, {Component} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import icons from '../assets/icons';
import Button from '../components/Button';
import Header from '../components/Header';
import PlacePicker from '../components/PlacePicker';
import {findPlace} from '../data/places';
import {formatDistance, formatRupiah} from '../domain/format';
import {findService, SERVICES} from '../domain/RideService';
import {PAYMENT} from '../domain/Trip';
import {colors} from '../theme';
import runAction from '../ui/runAction';

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.surface},
  content: {padding: 18},
  route: {borderWidth: 1, borderColor: colors.line, borderRadius: 12},
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 60,
    paddingHorizontal: 14,
  },
  fieldLine: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.line,
    marginLeft: 38,
  },
  dot: {width: 12, height: 12, borderRadius: 6, marginRight: 12},
  fieldLabel: {fontSize: 12, color: colors.muted},
  fieldValue: {fontSize: 16, color: colors.text, marginTop: 1},
  placeholder: {color: colors.muted},
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 22,
    marginBottom: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 72,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  selected: {borderColor: colors.primary, backgroundColor: colors.primarySoft},
  icon: {width: 46, height: 46, borderRadius: 23, marginRight: 12},
  grow: {flex: 1},
  optionName: {fontSize: 16, fontWeight: 'bold', color: colors.text},
  optionInfo: {fontSize: 12, color: colors.muted, marginTop: 2},
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'right',
  },
  oldPrice: {
    fontSize: 12,
    color: colors.muted,
    textAlign: 'right',
    textDecorationLine: 'line-through',
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: colors.text,
  },
  payments: {flexDirection: 'row'},
  payment: {flex: 1, minHeight: 58, justifyContent: 'center'},
  gap: {width: 10},
  promo: {color: colors.primaryDark, marginTop: 10, fontWeight: 'bold'},
  warning: {color: colors.danger, marginBottom: 10, textAlign: 'center'},
  footer: {
    padding: 18,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
    backgroundColor: colors.surface,
  },
});

export default class BookingScreen extends Component {
  constructor(props) {
    super(props);
    const {
      serviceId = 'bike',
      pickupId = null,
      destinationId = null,
      picking = null,
    } = props.params;
    this.state = {
      serviceId,
      pickupId,
      destinationId,
      picking,
      payment: PAYMENT.BALANCE,
      itemNote: '',
    };
  }

  get hasRoute() {
    return Boolean(this.state.pickupId && this.state.destinationId);
  }

  quoteFor(serviceId) {
    const {pickupId, destinationId} = this.state;
    return this.props.store.quote({serviceId, pickupId, destinationId});
  }

  /** What still has to be fixed before ordering, or null. */
  problem(quote) {
    const {payment, serviceId, itemNote} = this.state;
    if (
      payment === PAYMENT.BALANCE &&
      !this.props.store.state.wallet.canPay(quote.total)
    ) {
      return 'Saldo tidak cukup. Top up dulu atau pilih tunai.';
    }
    return findService(serviceId).validate({itemNote});
  }

  selectPlace = placeId => {
    this.setState(({picking, pickupId, destinationId}) => {
      const next = {pickupId, destinationId, [`${picking}Id`]: placeId};
      let nextPicking = null;
      if (!next.pickupId) {
        nextPicking = 'pickup';
      } else if (!next.destinationId) {
        nextPicking = 'destination';
      }
      return {...next, picking: nextPicking};
    });
  };

  submit = () => {
    const {store, replace} = this.props;
    const {serviceId, pickupId, destinationId, payment, itemNote} = this.state;
    runAction(() => {
      const trip = store.bookTrip({
        serviceId,
        pickupId,
        destinationId,
        payment,
        itemNote,
      });
      replace('trip', {tripId: trip.id});
    });
  };

  renderField(kind, label, color) {
    const placeId = this.state[`${kind}Id`];
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => this.setState({picking: kind})}
        style={styles.field}>
        <View style={[styles.dot, {backgroundColor: color}]} />
        <View style={styles.grow}>
          <Text style={styles.fieldLabel}>{label}</Text>
          <Text style={[styles.fieldValue, !placeId && styles.placeholder]}>
            {placeId ? findPlace(placeId).name : 'Pilih lokasi'}
          </Text>
        </View>
      </Pressable>
    );
  }

  renderService = service => {
    const selected = service.id === this.state.serviceId;
    const quote = this.hasRoute ? this.quoteFor(service.id) : null;
    return (
      <Pressable
        key={service.id}
        accessibilityRole="radio"
        accessibilityLabel={service.name}
        accessibilityState={{selected}}
        onPress={() => this.setState({serviceId: service.id})}
        style={[styles.option, selected && styles.selected]}>
        <Image
          fadeDuration={0}
          source={icons[service.id]}
          style={styles.icon}
        />
        <View style={styles.grow}>
          <Text style={styles.optionName}>{service.name}</Text>
          <Text style={styles.optionInfo}>
            {quote
              ? `${formatDistance(quote.distanceKm)}, sekitar ${
                  quote.minutes
                } menit`
              : service.description}
          </Text>
        </View>
        <View>
          {quote ? (
            <>
              {quote.discount > 0 && (
                <Text style={styles.oldPrice}>{formatRupiah(quote.fare)}</Text>
              )}
              <Text style={styles.price}>{formatRupiah(quote.total)}</Text>
            </>
          ) : (
            <Text style={styles.optionInfo}>
              mulai {formatRupiah(service.baseFare)}
            </Text>
          )}
        </View>
      </Pressable>
    );
  };

  renderPayment(payment, title, info) {
    const selected = this.state.payment === payment;
    return (
      <Pressable
        accessibilityRole="radio"
        accessibilityLabel={title}
        accessibilityState={{selected}}
        onPress={() => this.setState({payment})}
        style={[styles.option, styles.payment, selected && styles.selected]}>
        <View style={styles.grow}>
          <Text style={styles.optionName}>{title}</Text>
          <Text style={styles.optionInfo}>{info}</Text>
        </View>
      </Pressable>
    );
  }

  renderFooter() {
    if (!this.hasRoute) {
      return <Button disabled title="Pilih lokasi jemput dan tujuan" />;
    }
    const quote = this.quoteFor(this.state.serviceId);
    const problem = this.problem(quote);
    return (
      <>
        {problem && <Text style={styles.warning}>{problem}</Text>}
        <Button
          disabled={Boolean(problem)}
          title={`Pesan ${quote.service.name} · ${formatRupiah(quote.total)}`}
          onPress={this.submit}
        />
      </>
    );
  }

  render() {
    const {store, goBack} = this.props;
    const {picking, serviceId, itemNote, pickupId, destinationId} = this.state;
    const promo = this.hasRoute ? this.quoteFor(serviceId).promo : null;
    return (
      <View style={styles.screen}>
        <Header title="Pesan perjalanan" onBack={goBack} />
        <ScrollView
          style={styles.grow}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">
          <View style={styles.route}>
            {this.renderField('pickup', 'Lokasi jemput', colors.primary)}
            <View style={styles.fieldLine} />
            {this.renderField('destination', 'Tujuan', colors.danger)}
          </View>
          <Text style={styles.sectionTitle}>Pilih layanan</Text>
          {SERVICES.map(this.renderService)}
          {promo && (
            <Text style={styles.promo}>
              Promo {promo.id} terpasang otomatis
            </Text>
          )}
          {serviceId === 'send' && (
            <>
              <Text style={styles.sectionTitle}>Barang yang dikirim</Text>
              <TextInput
                accessibilityLabel="Barang yang dikirim"
                placeholder="Contoh: dokumen dalam map"
                placeholderTextColor={colors.muted}
                maxLength={80}
                value={itemNote}
                onChangeText={text => this.setState({itemNote: text})}
                style={styles.input}
              />
            </>
          )}
          <Text style={styles.sectionTitle}>Bayar dengan</Text>
          <View style={styles.payments}>
            {this.renderPayment(
              PAYMENT.BALANCE,
              'Saldo Oboy',
              formatRupiah(store.state.wallet.balance),
            )}
            <View style={styles.gap} />
            {this.renderPayment(PAYMENT.CASH, 'Tunai', 'Bayar ke driver')}
          </View>
        </ScrollView>
        <View style={styles.footer}>{this.renderFooter()}</View>
        {picking && (
          <PlacePicker
            key={picking}
            title={picking === 'pickup' ? 'Dijemput di mana?' : 'Mau ke mana?'}
            excludeId={picking === 'pickup' ? destinationId : pickupId}
            onSelect={this.selectPlace}
            onClose={() => this.setState({picking: null})}
          />
        )}
      </View>
    );
  }
}
