import React, {PureComponent} from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {findPlace} from '../data/places';
import {colors} from '../theme';
import {phaseText} from '../ui/phaseText';

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.primaryDark,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  title: {color: 'white', fontWeight: 'bold', fontSize: 14},
  body: {color: 'white', fontSize: 12, marginTop: 2},
});

export default class ActiveTripBar extends PureComponent {
  render() {
    const {trip, phase, onPress} = this.props;
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={styles.bar}>
        <Text style={styles.title}>{phaseText(phase).title}</Text>
        <Text style={styles.body}>
          Ke {findPlace(trip.destinationId).name}. Ketuk untuk melihat
          perjalanan.
        </Text>
      </Pressable>
    );
  }
}
