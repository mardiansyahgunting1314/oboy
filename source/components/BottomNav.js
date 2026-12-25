import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {useLanguage} from '../i18n/LanguageContext';
import {colors} from '../theme';
import Tap from './Tap';

const TABS = [
  {id: 'home', title: 'tabHome', icon: '🏠'},
  {id: 'activity', title: 'tabActivity', icon: '🧾'},
  {id: 'payment', title: 'tabBalance', icon: '👛'},
  {id: 'inbox', title: 'tabInbox', icon: '🔔'},
  {id: 'account', title: 'tabAccount', icon: '👤'},
];

const BottomNav = ({current, onChange}) => {
  const {t} = useLanguage();
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.row}>
        {TABS.map(({id, title, icon}) => {
          const selected = id === current;
          return (
            <Tap
              key={id}
              accessibilityRole="tab"
              accessibilityLabel={t(title)}
              accessibilityState={{selected}}
              onPress={() => onChange(id)}
              style={styles.tab}>
              <View style={[styles.pill, selected && styles.pillOn]}>
                <Text allowFontScaling={false} style={styles.icon}>
                  {icon}
                </Text>
              </View>
              <Text
                numberOfLines={1}
                maxFontSizeMultiplier={1.3}
                style={[styles.label, selected && styles.selected]}>
                {t(title)}
              </Text>
            </Tap>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  tab: {flex: 1, alignItems: 'center', paddingVertical: 8},
  // Always has a background: Android drops the rounding when one is added later.
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 3,
    borderRadius: 14,
    backgroundColor: colors.white,
  },
  pillOn: {backgroundColor: colors.primarySoft},
  icon: {fontSize: 20},
  label: {fontSize: 12, marginTop: 3, color: colors.muted},
  selected: {color: colors.primary, fontWeight: 'bold'},
});

export default BottomNav;
