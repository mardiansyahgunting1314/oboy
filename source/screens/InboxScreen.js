import React, {PureComponent} from 'react';
import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import EmptyState from '../components/EmptyState';
import Header from '../components/Header';
import {formatDateTime} from '../domain/format';
import {colors} from '../theme';

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.surface},
  item: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  title: {fontSize: 15, fontWeight: 'bold', color: colors.text},
  body: {marginTop: 3, color: colors.text, lineHeight: 20},
  date: {marginTop: 4, fontSize: 12, color: colors.muted},
});

export default class InboxScreen extends PureComponent {
  componentDidMount() {
    this.props.store.markMessagesRead();
  }

  componentDidUpdate() {
    this.props.store.markMessagesRead();
  }

  renderItem = ({item}) => (
    <Pressable
      accessibilityRole="button"
      onPress={() => this.props.navigate('trip', {tripId: item.id})}
      style={styles.item}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body}>{item.body}</Text>
      <Text style={styles.date}>{formatDateTime(item.at)}</Text>
    </Pressable>
  );

  render() {
    return (
      <View style={styles.screen}>
        <Header title="Pesan" />
        <FlatList
          data={this.props.store.state.messages}
          keyExtractor={message => message.id}
          renderItem={this.renderItem}
          ListEmptyComponent={
            <EmptyState
              title="Belum ada pesan"
              body="Kabar perjalanan yang selesai akan masuk ke sini."
            />
          }
        />
      </View>
    );
  }
}
