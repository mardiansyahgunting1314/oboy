import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme';

// Decorative: the text next to it, or the button label, carries the meaning.
const IconBadge = ({icon, size = 48, tint = colors.primarySoft, style}) => (
  <View
    accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants"
    style={[
      styles.badge,
      {
        width: size,
        height: size,
        borderRadius: size / 3,
        backgroundColor: tint,
      },
      style,
    ]}>
    <Text allowFontScaling={false} style={{fontSize: size * 0.52}}>
      {icon}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  badge: {alignItems: 'center', justifyContent: 'center'},
});

export default IconBadge;
