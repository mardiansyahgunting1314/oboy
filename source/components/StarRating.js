import React, {PureComponent} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme';

const styles = StyleSheet.create({
  row: {flexDirection: 'row', justifyContent: 'center'},
  star: {width: 48, height: 48, alignItems: 'center', justifyContent: 'center'},
  text: {fontSize: 34, color: colors.line},
  filled: {color: colors.star},
});

export default class StarRating extends PureComponent {
  render() {
    const {value, onChange} = this.props;
    return (
      <View style={styles.row}>
        {[1, 2, 3, 4, 5].map(star => (
          <Pressable
            key={star}
            accessibilityRole="button"
            accessibilityLabel={`Beri ${star} bintang`}
            accessibilityState={{selected: star === value}}
            onPress={() => onChange(star)}
            style={styles.star}>
            <Text style={[styles.text, star <= value && styles.filled]}>★</Text>
          </Pressable>
        ))}
      </View>
    );
  }
}
