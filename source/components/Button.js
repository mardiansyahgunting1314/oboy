import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {colors} from '../theme';

const Button = ({title, onPress, disabled = false, variant = 'primary'}) => (
  <Pressable
    accessibilityRole="button"
    accessibilityState={{disabled}}
    disabled={disabled}
    onPress={onPress}
    style={({pressed}) => [
      styles.base,
      styles[variant],
      disabled && styles.disabled,
      pressed && styles.pressed,
    ]}>
    <Text style={[styles.text, variant === 'outline' && styles.outlineText]}>
      {title}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  base: {
    borderRadius: 10,
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primary: {backgroundColor: colors.primary},
  outline: {borderWidth: 1, borderColor: colors.danger},
  disabled: {backgroundColor: '#6b6b75'},
  pressed: {opacity: 0.7},
  text: {color: colors.white, fontSize: 16, fontWeight: 'bold'},
  outlineText: {color: colors.danger},
});

export default Button;
