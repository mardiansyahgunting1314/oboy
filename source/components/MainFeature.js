import React from 'react';
import {StyleSheet, View} from 'react-native';
import MainFeatureSub from './MainFeatureSub';

// Available services come first; the others are dimmed.
const FEATURES = [
  {title: 'Bike', icon: '🛵', service: 'bike'},
  {title: 'Car', icon: '🚗', service: 'car'},
  {title: 'Food', icon: '🍜'},
  {title: 'Delivery', icon: '📦'},
  {title: 'Subscription', icon: '🎟️'},
  {title: 'Doctor', icon: '🩺'},
  {title: 'Pulsa/Token', icon: '⚡'},
  {title: 'More', icon: '➕'},
];

const MainFeature = ({onBook, onUnavailable}) => (
  <View style={styles.wrapperMainFeature}>
    {FEATURES.map(({title, icon, service}) => (
      <MainFeatureSub
        key={title}
        icon={icon}
        title={title}
        available={Boolean(service)}
        onPress={() => (service ? onBook(service) : onUnavailable(title))}
      />
    ))}
  </View>
);

const styles = StyleSheet.create({
  wrapperMainFeature: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    width: '100%',
  },
});

export default MainFeature;
