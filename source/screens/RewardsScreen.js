import React, {PureComponent} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import icons from '../assets/icons';
import Button from '../components/Button';
import Header from '../components/Header';
import {formatNumber, formatRupiah} from '../domain/format';
import {REWARD} from '../domain/Wallet';
import {colors} from '../theme';
import runAction from '../ui/runAction';

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.surface},
  content: {padding: 24, alignItems: 'center'},
  icon: {width: 72, height: 72, resizeMode: 'contain'},
  points: {fontSize: 30, fontWeight: 'bold', color: colors.text, marginTop: 10},
  text: {
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 6,
  },
  button: {alignSelf: 'stretch', marginTop: 24},
});

export default class RewardsScreen extends PureComponent {
  render() {
    const {store, goBack} = this.props;
    const {wallet} = store.state;
    const missing = REWARD.points - wallet.points;
    return (
      <View style={styles.screen}>
        <Header title="Rewards" onBack={goBack} />
        <View style={styles.content}>
          <Image fadeDuration={0} source={icons.reward} style={styles.icon} />
          <Text style={styles.points}>{formatNumber(wallet.points)} poin</Text>
          <Text style={styles.text}>
            Setiap Rp 1.000 ongkos perjalanan yang selesai memberi 1 poin.{' '}
            {REWARD.points} poin bisa ditukar dengan saldo{' '}
            {formatRupiah(REWARD.value)}.
          </Text>
          <Button
            disabled={!wallet.canRedeem()}
            title={
              wallet.canRedeem()
                ? `Tukar ${REWARD.points} poin`
                : `Kurang ${formatNumber(missing)} poin lagi`
            }
            onPress={() => runAction(() => store.redeemPoints())}
            style={styles.button}
          />
        </View>
      </View>
    );
  }
}
