import React, {PureComponent} from 'react';
import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import banner from '../assets/images/awan.jpg';
import BalanceCard from '../components/BalanceCard';
import PromoList from '../components/PromoList';
import ServiceGrid from '../components/ServiceGrid';
import {greetingFor} from '../domain/format';
import {PROMOS} from '../domain/Promo';
import {colors, TOP_INSET} from '../theme';

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.surface},
  content: {paddingBottom: 24},
  banner: {
    height: 128 + TOP_INSET,
    paddingTop: TOP_INSET + 14,
    paddingHorizontal: 18,
  },
  greeting: {fontSize: 14, color: colors.text},
  name: {fontSize: 20, fontWeight: 'bold', color: colors.text},
  search: {
    marginHorizontal: 18,
    marginTop: 16,
    minHeight: 50,
    borderRadius: 25,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
    backgroundColor: colors.danger,
  },
  searchText: {fontSize: 16, color: colors.text},
  body: {marginHorizontal: 18},
  divider: {height: 10, backgroundColor: colors.background, marginTop: 14},
  sectionTitle: {
    marginHorizontal: 18,
    marginTop: 18,
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
  },
});

export default class HomeScreen extends PureComponent {
  order = serviceId => this.props.navigate('booking', {serviceId});

  render() {
    const {store, selectTab, navigate} = this.props;
    const {name, wallet} = store.state;
    const promos = PROMOS.filter(promo =>
      promo.serviceIds.some(serviceId =>
        promo.appliesTo({serviceId, completedTrips: store.completedTrips}),
      ),
    );
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <ImageBackground source={banner} fadeDuration={0} style={styles.banner}>
          <Text style={styles.greeting}>{greetingFor(new Date())},</Text>
          <Text numberOfLines={1} style={styles.name}>
            {name}
          </Text>
        </ImageBackground>
        <BalanceCard
          wallet={wallet}
          onOpenWallet={() => selectTab('payment')}
          onTopUp={() => navigate('topUp')}
          onRewards={() => navigate('rewards')}
        />
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            navigate('booking', {serviceId: 'bike', picking: 'destination'})
          }
          style={styles.search}>
          <View style={styles.dot} />
          <Text style={styles.searchText}>Mau ke mana hari ini?</Text>
        </Pressable>
        <View style={styles.body}>
          <ServiceGrid onSelect={this.order} />
        </View>
        <View style={styles.divider} />
        <Text style={styles.sectionTitle}>Promo untuk Anda</Text>
        <PromoList promos={promos} onSelect={this.order} />
      </ScrollView>
    );
  }
}
