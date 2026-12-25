import React, {Component} from 'react';
import {
  BackHandler,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {PLACES} from '../data/places';
import {colors} from '../theme';
import EmptyState from './EmptyState';
import Header from './Header';

const styles = StyleSheet.create({
  screen: {...StyleSheet.absoluteFillObject, backgroundColor: colors.surface},
  input: {
    margin: 18,
    marginBottom: 8,
    height: 48,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.background,
  },
  item: {
    minHeight: 60,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  name: {fontSize: 16, color: colors.text},
  area: {marginTop: 2, color: colors.muted, fontSize: 13},
});

export default class PlacePicker extends Component {
  state = {query: ''};

  componentDidMount() {
    this.backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      this.props.onClose();
      return true;
    });
  }

  componentWillUnmount() {
    this.backHandler.remove();
  }

  renderItem = ({item}) => (
    <Pressable
      accessibilityRole="button"
      onPress={() => this.props.onSelect(item.id)}
      style={styles.item}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.area}>{item.area}</Text>
    </Pressable>
  );

  render() {
    const {title, excludeId, onClose} = this.props;
    const {query} = this.state;
    return (
      <View style={styles.screen}>
        <Header title={title} onBack={onClose} />
        <TextInput
          accessibilityLabel="Cari lokasi"
          placeholder="Cari lokasi"
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={text => this.setState({query: text})}
          style={styles.input}
        />
        <FlatList
          data={PLACES.filter(
            place => place.id !== excludeId && place.matches(query),
          )}
          keyExtractor={place => place.id}
          keyboardShouldPersistTaps="handled"
          renderItem={this.renderItem}
          ListEmptyComponent={
            <EmptyState
              title="Lokasi tidak ditemukan"
              body="Coba nama tempat lain di Jakarta."
            />
          }
        />
      </View>
    );
  }
}
