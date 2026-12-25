import React, {PureComponent} from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {colors} from '../theme';

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  outline: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  disabled: {backgroundColor: '#b9c4bd'},
  pressed: {opacity: 0.8},
  text: {color: 'white', fontSize: 16, fontWeight: 'bold', textAlign: 'center'},
  outlineText: {color: colors.primaryDark},
  dangerText: {color: colors.danger},
});

export default class Button extends PureComponent {
  render() {
    const {title, onPress, disabled, variant, style} = this.props;
    const outlined = variant === 'outline' || variant === 'danger';
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityState={{disabled: Boolean(disabled)}}
        disabled={disabled}
        onPress={onPress}
        style={({pressed}) => [
          styles.button,
          outlined && styles.outline,
          disabled && styles.disabled,
          pressed && styles.pressed,
          style,
        ]}>
        <Text
          style={[
            styles.text,
            outlined && styles.outlineText,
            variant === 'danger' && styles.dangerText,
          ]}>
          {title}
        </Text>
      </Pressable>
    );
  }
}
