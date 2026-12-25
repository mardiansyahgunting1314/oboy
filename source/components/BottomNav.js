import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme';
import Tap from './Tap';

const TABS = [
  {id: 'home', title: 'Beranda', icon: '🏠'},
  {id: 'activity', title: 'Aktivitas', icon: '🧾'},
  {id: 'payment', title: 'Saldo', icon: '👛'},
  {id: 'inbox', title: 'Pesan', icon: '🔔'},
  {id: 'account', title: 'Akun', icon: '👤'},
];

const BottomNav = ({current, onChange}) => (
  <SafeAreaView style={styles.safe}>
    <View style={styles.row}>
      {TABS.map(({id, title, icon}) => {
        const selected = id === current;
        return (
          <Tap
            key={id}
            accessibilityRole="tab"
            accessibilityLabel={title}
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
              {title}
            </Text>
          </Tap>
        );
      })}
    </View>
  </SafeAreaView>
);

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
  pill: {paddingHorizontal: 14, paddingVertical: 3, borderRadius: 14},
  pillOn: {backgroundColor: colors.primarySoft},
  icon: {fontSize: 20},
  label: {fontSize: 12, marginTop: 3, color: colors.muted},
  selected: {color: colors.primary, fontWeight: 'bold'},
});

export default BottomNav;
