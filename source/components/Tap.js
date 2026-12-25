import React from 'react';
import {Pressable, StyleSheet} from 'react-native';

// Every tappable area: at least 48dp high, and visibly reacts to a press.
const Tap = ({style, ...props}) => (
  <Pressable
    accessibilityRole="button"
    {...props}
    style={({pressed}) => [styles.base, style, pressed && styles.pressed]}
  />
);

const styles = StyleSheet.create({
  base: {minHeight: 48},
  pressed: {opacity: 0.6},
});

export default Tap;
