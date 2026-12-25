import React, {PureComponent} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Button from '../components/Button';
import Header from '../components/Header';
import {formatRupiah} from '../domain/format';
import {TOP_UP_AMOUNTS} from '../domain/Wallet';
import {colors} from '../theme';
import runAction from '../ui/runAction';

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.surface},
  content: {padding: 18},
  text: {color: colors.muted, lineHeight: 20},
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  amount: {
    width: '48.5%',
    minHeight: 60,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {borderColor: colors.primary, backgroundColor: colors.primarySoft},
  amountText: {fontSize: 16, fontWeight: 'bold', color: colors.text},
  button: {marginTop: 14},
});

export default class TopUpScreen extends PureComponent {
  state = {amount: TOP_UP_AMOUNTS[1]};

  submit = () => {
    const {store, goBack} = this.props;
    if (runAction(() => store.topUp(this.state.amount))) {
      goBack();
    }
  };

  render() {
    const {store, goBack} = this.props;
    return (
      <View style={styles.screen}>
        <Header title="Top up" onBack={goBack} />
        <View style={styles.content}>
          <Text style={styles.text}>
            Saldo sekarang {formatRupiah(store.state.wallet.balance)}. Ini saldo
            simulasi, tidak ada uang sungguhan yang ditagih.
          </Text>
          <View style={styles.grid}>
            {TOP_UP_AMOUNTS.map(amount => {
              const selected = amount === this.state.amount;
              return (
                <Pressable
                  key={amount}
                  accessibilityRole="radio"
                  accessibilityState={{selected}}
                  onPress={() => this.setState({amount})}
                  style={[styles.amount, selected && styles.selected]}>
                  <Text style={styles.amountText}>{formatRupiah(amount)}</Text>
                </Pressable>
              );
            })}
          </View>
          <Button
            title={`Tambah ${formatRupiah(this.state.amount)}`}
            onPress={this.submit}
            style={styles.button}
          />
        </View>
      </View>
    );
  }
}
