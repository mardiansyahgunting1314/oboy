import React, {PureComponent} from 'react';
import {Pressable, ScrollView, StyleSheet, Text} from 'react-native';

const styles = StyleSheet.create({
  list: {paddingHorizontal: 18, paddingVertical: 12},
  card: {
    width: 250,
    minHeight: 104,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
  },
  title: {color: 'white', fontSize: 16, fontWeight: 'bold'},
  body: {color: 'white', marginTop: 6, fontSize: 13},
});

export default class PromoList extends PureComponent {
  render() {
    const {promos, onSelect} = this.props;
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}>
        {promos.map(promo => (
          <Pressable
            key={promo.id}
            accessibilityRole="button"
            onPress={() => onSelect(promo.serviceIds[0])}
            style={[styles.card, {backgroundColor: promo.color}]}>
            <Text style={styles.title}>{promo.title}</Text>
            <Text style={styles.body}>{promo.description}</Text>
          </Pressable>
        ))}
      </ScrollView>
    );
  }
}
