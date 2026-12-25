import React, {PureComponent} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {colors, TOP_INSET} from '../theme';

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56 + TOP_INSET,
    paddingTop: TOP_INSET,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  back: {
    width: 48,
    height: 48,
    marginLeft: -14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    width: 12,
    height: 12,
    borderLeftWidth: 2.5,
    borderBottomWidth: 2.5,
    borderColor: colors.text,
    transform: [{rotate: '45deg'}],
  },
  title: {fontSize: 19, fontWeight: 'bold', color: colors.text},
});

export default class Header extends PureComponent {
  render() {
    const {title, onBack} = this.props;
    return (
      <View style={styles.wrapper}>
        {onBack && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Kembali"
            onPress={onBack}
            style={styles.back}>
            <View style={styles.arrow} />
          </Pressable>
        )}
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
      </View>
    );
  }
}
