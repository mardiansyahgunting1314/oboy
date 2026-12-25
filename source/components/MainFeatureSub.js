import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {useLanguage} from '../i18n/LanguageContext';
import {colors} from '../theme';
import IconBadge from './IconBadge';
import Tap from './Tap';

const MainFeatureSub = ({icon, title, available, onPress}) => {
  const {t} = useLanguage();
  return (
    <Tap
      accessibilityLabel={available ? title : t('soonLabel', {title})}
      onPress={onPress}
      style={styles.wrapper}>
      <IconBadge
        icon={icon}
        size={54}
        tint={available ? colors.primarySoft : colors.background}
        style={!available && styles.dimmed}
      />
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        style={[styles.title, available && styles.available]}>
        {title}
      </Text>
      {!available && (
        <Text numberOfLines={1} adjustsFontSizeToFit style={styles.soon}>
          {t('soon')}
        </Text>
      )}
    </Tap>
  );
};

const styles = StyleSheet.create({
  wrapper: {width: '25%', alignItems: 'center', paddingVertical: 8},
  dimmed: {opacity: 0.45},
  title: {
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 2,
    fontSize: 13,
    color: colors.muted,
  },
  available: {color: colors.text, fontWeight: 'bold'},
  soon: {fontSize: 12, color: colors.muted},
});

export default MainFeatureSub;
