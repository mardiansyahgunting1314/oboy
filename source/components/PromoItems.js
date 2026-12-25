import React from 'react';
import {StyleSheet, View} from 'react-native';
import {SERVICES} from '../data/services';
import {formatIDR} from '../utils/format';
import PromoItemSub from './PromoItemSub';

const PromoItems = ({onBook}) => (
  <View style={styles.wrapper}>
    {Object.values(SERVICES).map(({id, title, icon, promo}) => (
      <PromoItemSub
        key={id}
        icon={icon}
        title={`${title} hemat ${promo.rate * 100}%`}
        text={`Diskon otomatis, maks. ${formatIDR(promo.max)}`}
        onPress={() => onBook(id)}
      />
    ))}
  </View>
);

const styles = StyleSheet.create({
  wrapper: {flexDirection: 'row', gap: 18, marginHorizontal: 18},
});

export default PromoItems;
