import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {SERVICES} from '../data/services';
import {TRIP_STATUS} from '../data/tripStatus';
import {colors} from '../theme';
import IconBadge from './IconBadge';
import Tap from './Tap';

// Keeps the running trip visible on every tab.
const TripBar = ({trip, onPress}) => (
  <Tap onPress={onPress} style={styles.bar}>
    <IconBadge icon={SERVICES[trip.serviceId].icon} size={40} />
    <View style={styles.text}>
      <Text style={styles.title}>{TRIP_STATUS[trip.status][0]}</Text>
      <Text style={styles.body}>Ke {trip.to.name}</Text>
    </View>
    <Text style={styles.action}>Lihat</Text>
  </Tap>
);

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    backgroundColor: colors.primary,
  },
  text: {flex: 1, marginHorizontal: 12},
  title: {fontSize: 15, fontWeight: 'bold', color: colors.white},
  body: {fontSize: 13, color: colors.white, marginTop: 2},
  action: {fontSize: 15, fontWeight: 'bold', color: colors.white},
});

export default TripBar;
