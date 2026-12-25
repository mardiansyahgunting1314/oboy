import React, {PureComponent} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme';

const TABS = [
  {
    id: 'home',
    title: 'Beranda',
    icon: require('../assets/icon/nav-home.jpg'),
    activeIcon: require('../assets/icon/nav-home-active.jpg'),
  },
  {
    id: 'activity',
    title: 'Aktivitas',
    icon: require('../assets/icon/nav-activity.jpg'),
    activeIcon: require('../assets/icon/nav-activity-active.jpg'),
  },
  {
    id: 'payment',
    title: 'Dompet',
    icon: require('../assets/icon/nav-payment.jpg'),
    activeIcon: require('../assets/icon/nav-payment-active.jpg'),
  },
  {
    id: 'inbox',
    title: 'Pesan',
    icon: require('../assets/icon/nav-inbox.jpg'),
    activeIcon: require('../assets/icon/nav-inbox-active.jpg'),
  },
  {
    id: 'account',
    title: 'Akun',
    icon: require('../assets/icon/nav-account.jpg'),
    activeIcon: require('../assets/icon/nav-account-active.jpg'),
  },
];

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
  },
  tab: {flex: 1, alignItems: 'center', paddingVertical: 8, minHeight: 56},
  icon: {width: 26, height: 26},
  title: {fontSize: 11, marginTop: 3, color: colors.muted},
  activeTitle: {color: colors.primaryDark, fontWeight: 'bold'},
  badge: {
    position: 'absolute',
    top: -4,
    right: -9,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {color: 'white', fontSize: 10, fontWeight: 'bold'},
});

export default class TabBar extends PureComponent {
  renderTab = ({id, title, icon, activeIcon}) => {
    const {active, unreadCount, onSelect} = this.props;
    const selected = id === active;
    const badge = id === 'inbox' && unreadCount > 0;
    return (
      <Pressable
        key={id}
        accessibilityRole="tab"
        accessibilityLabel={
          badge ? `${title}, ${unreadCount} belum dibaca` : title
        }
        accessibilityState={{selected}}
        onPress={() => onSelect(id)}
        style={styles.tab}>
        <View>
          <Image
            fadeDuration={0}
            source={selected ? activeIcon : icon}
            style={styles.icon}
          />
          {badge && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {unreadCount > 9 ? '9+' : unreadCount}
              </Text>
            </View>
          )}
        </View>
        <Text style={[styles.title, selected && styles.activeTitle]}>
          {title}
        </Text>
      </Pressable>
    );
  };

  render() {
    return <View style={styles.bar}>{TABS.map(this.renderTab)}</View>;
  }
}
