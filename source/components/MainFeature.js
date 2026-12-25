import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useLanguage} from '../i18n/LanguageContext';
import MainFeatureSub from './MainFeatureSub';

// Available services come first; the others are dimmed. Product names (title)
// stay the same in every language.
const FEATURES = [
  {title: 'Bike', icon: '🛵', service: 'bike'},
  {title: 'Car', icon: '🚗', service: 'car'},
  {title: 'Food', icon: '🍜'},
  {title: 'Delivery', icon: '📦'},
  {key: 'subscription', icon: '🎟️'},
  {key: 'doctor', icon: '🩺'},
  {key: 'phoneCredit', icon: '⚡'},
  {key: 'more', icon: '➕'},
];

const MainFeature = ({onBook, onUnavailable}) => {
  const {t} = useLanguage();
  return (
    <View style={styles.wrapperMainFeature}>
      {FEATURES.map(({key, title: name, icon, service}) => {
        const title = name || t(key);
        return (
          <MainFeatureSub
            key={title}
            icon={icon}
            title={title}
            available={Boolean(service)}
            onPress={() => (service ? onBook(service) : onUnavailable(title))}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapperMainFeature: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    width: '100%',
  },
});

export default MainFeature;
