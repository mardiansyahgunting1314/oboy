import React, {PureComponent} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import icons from '../assets/icons';
import {formatNumber, formatRupiah} from '../domain/format';
import {colors} from '../theme';

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 18,
    marginTop: -44,
    padding: 14,
    borderRadius: 12,
    backgroundColor: colors.surface,
    elevation: 4,
    shadowColor: 'black',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {fontSize: 16, fontWeight: 'bold', color: colors.text},
  points: {marginTop: 2, color: colors.muted, fontSize: 12},
  balance: {fontSize: 18, fontWeight: 'bold', color: colors.text},
  line: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.line,
    marginVertical: 12,
  },
  action: {flex: 1, alignItems: 'center', minHeight: 56},
  icon: {width: 38, height: 38, resizeMode: 'contain'},
  label: {marginTop: 5, color: colors.text, fontSize: 13},
});

export default class BalanceCard extends PureComponent {
  renderAction(label, icon, onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={styles.action}>
        <Image fadeDuration={0} source={icon} style={styles.icon} />
        <Text style={styles.label}>{label}</Text>
      </Pressable>
    );
  }

  render() {
    const {wallet, onOpenWallet, onTopUp, onRewards} = this.props;
    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={styles.title}>Saldo Oboy</Text>
            <Text style={styles.points}>
              {formatNumber(wallet.points)} poin
            </Text>
          </View>
          <Text style={styles.balance}>{formatRupiah(wallet.balance)}</Text>
        </View>
        <View style={styles.line} />
        <View style={styles.row}>
          {this.renderAction('Dompet', icons.pay, onOpenWallet)}
          {this.renderAction('Top Up', icons.topup, onTopUp)}
          {this.renderAction('Rewards', icons.reward, onRewards)}
        </View>
      </View>
    );
  }
}
