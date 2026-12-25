import React from 'react';
import {StyleSheet, Text} from 'react-native';
import IconBadge from './IconBadge';
import Tap from './Tap';
import {colors} from '../theme';

const PromoItemSub = ({icon, title, text, onPress}) => (
  <Tap onPress={onPress} style={styles.wrapper}>
    <IconBadge icon={icon} size={64} style={styles.promoImage} />
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.text}>{text}</Text>
  </Tap>
);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: colors.white,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: {width: 0, height: 2},
    borderRadius: 8,
    padding: 12,
  },
  promoImage: {marginBottom: 10},
  title: {fontSize: 15, fontWeight: 'bold', color: colors.text},
  text: {fontSize: 13, color: colors.muted, marginTop: 3},
});

export default PromoItemSub;
