import React, {PureComponent} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import Header from '../components/Header';
import {formatDateTime, formatNumber, formatRupiah} from '../domain/format';
import {colors} from '../theme';

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.surface},
  card: {
    margin: 18,
    padding: 18,
    borderRadius: 14,
    backgroundColor: colors.primaryDark,
  },
  label: {color: 'white', fontSize: 13},
  balance: {color: 'white', fontSize: 28, fontWeight: 'bold', marginTop: 4},
  buttons: {flexDirection: 'row', marginTop: 16},
  button: {flex: 1},
  gap: {width: 10},
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginHorizontal: 18,
    marginBottom: 4,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  title: {fontSize: 15, color: colors.text},
  date: {fontSize: 12, color: colors.muted, marginTop: 2},
  amount: {fontSize: 15, fontWeight: 'bold', color: colors.text},
  income: {color: colors.primaryDark},
});

export default class WalletScreen extends PureComponent {
  renderItem = ({item}) => (
    <View style={styles.item}>
      <View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.date}>{formatDateTime(item.at)}</Text>
      </View>
      <Text style={[styles.amount, item.amount > 0 && styles.income]}>
        {item.amount > 0 ? '+' : ''}
        {formatRupiah(item.amount)}
      </Text>
    </View>
  );

  render() {
    const {store, navigate} = this.props;
    const {wallet} = store.state;
    return (
      <View style={styles.screen}>
        <Header title="Dompet" />
        <View style={styles.card}>
          <Text style={styles.label}>Saldo Oboy (simulasi)</Text>
          <Text style={styles.balance}>{formatRupiah(wallet.balance)}</Text>
          <Text style={styles.label}>{formatNumber(wallet.points)} poin</Text>
          <View style={styles.buttons}>
            <Button
              variant="outline"
              title="Top up"
              onPress={() => navigate('topUp')}
              style={styles.button}
            />
            <View style={styles.gap} />
            <Button
              variant="outline"
              title="Tukar poin"
              onPress={() => navigate('rewards')}
              style={styles.button}
            />
          </View>
        </View>
        <Text style={styles.sectionTitle}>Riwayat</Text>
        <FlatList
          data={wallet.entries}
          keyExtractor={entry => entry.id}
          renderItem={this.renderItem}
          ListEmptyComponent={
            <EmptyState
              title="Belum ada transaksi"
              body="Top up dan pembayaran dengan saldo tercatat di sini."
            />
          }
        />
      </View>
    );
  }
}
