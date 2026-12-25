import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {colors} from '../theme';
import IconBadge from './IconBadge';
import Tap from './Tap';
const OboyComponents = ({onPayment, onUnavailable}) => {
  const items = [
    {title: 'Pay', icon: '💸', onPress: () => onUnavailable('Pay')},
    {title: 'Top Up', icon: '➕', onPress: onPayment},
    {
      title: 'Rewards',
      icon: '🎁',
      onPress: () => onUnavailable('Rewards'),
    },
  ];
  return (
    <View style={styles.wrapperPay}>
      {items.map(({title, icon, onPress}) => (
        <Tap
          key={title}
          accessibilityLabel={title}
          onPress={onPress}
          style={styles.item}>
          <IconBadge icon={icon} size={44} />
          <Text style={styles.label}>{title}</Text>
        </Tap>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapperPay: {flexDirection: 'row'},
  item: {flex: 1, alignItems: 'center', paddingTop: 16},
  label: {marginTop: 5, color: colors.text},
});

export default OboyComponents;
