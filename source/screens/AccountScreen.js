import React, {PureComponent} from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {version} from '../../package.json';
import Button from '../components/Button';
import Header from '../components/Header';
import {colors} from '../theme';
import runAction from '../ui/runAction';

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.surface},
  content: {padding: 18},
  label: {fontSize: 13, color: colors.muted, marginBottom: 6},
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: colors.text,
  },
  button: {marginTop: 12},
  note: {
    marginTop: 26,
    padding: 14,
    borderRadius: 12,
    backgroundColor: colors.background,
  },
  noteTitle: {fontWeight: 'bold', color: colors.text},
  noteText: {marginTop: 4, color: colors.muted, lineHeight: 20},
  version: {marginTop: 18, textAlign: 'center', color: colors.muted},
});

export default class AccountScreen extends PureComponent {
  state = {name: this.props.store.state.name};

  saveName = () => {
    const {store} = this.props;
    if (runAction(() => store.rename(this.state.name))) {
      this.setState({name: store.state.name});
      Alert.alert('Tersimpan', 'Nama Anda sudah diperbarui.');
    }
  };

  confirmReset = () => {
    const {store} = this.props;
    Alert.alert(
      'Hapus semua data?',
      'Riwayat, saldo, dan poin kembali ke awal. Ini tidak bisa dibatalkan.',
      [
        {text: 'Tidak', style: 'cancel'},
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => {
            store.reset();
            this.setState({name: store.state.name});
          },
        },
      ],
    );
  };

  render() {
    const {name} = this.state;
    const changed = name.trim() !== this.props.store.state.name;
    return (
      <View style={styles.screen}>
        <Header title="Akun" />
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">
          <Text style={styles.label}>Nama</Text>
          <TextInput
            accessibilityLabel="Nama"
            maxLength={30}
            value={name}
            onChangeText={text => this.setState({name: text})}
            style={styles.input}
          />
          <Button
            disabled={!changed || !name.trim()}
            title="Simpan nama"
            onPress={this.saveName}
            style={styles.button}
          />
          <View style={styles.note}>
            <Text style={styles.noteTitle}>Mode simulasi</Text>
            <Text style={styles.noteText}>
              Driver, perjalanan, dan saldo di aplikasi ini adalah simulasi.
              Semua data hanya tersimpan di HP ini.
            </Text>
          </View>
          <Button
            variant="danger"
            title="Hapus semua data"
            onPress={this.confirmReset}
            style={styles.button}
          />
          <Text style={styles.version}>Oboy {version}</Text>
        </ScrollView>
      </View>
    );
  }
}
