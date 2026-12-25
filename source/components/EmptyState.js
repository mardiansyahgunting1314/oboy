import React, {PureComponent} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme';

const styles = StyleSheet.create({
  wrapper: {alignItems: 'center', paddingVertical: 48, paddingHorizontal: 32},
  title: {fontSize: 16, fontWeight: 'bold', color: colors.text},
  body: {
    marginTop: 6,
    textAlign: 'center',
    color: colors.muted,
    lineHeight: 20,
  },
});

export default class EmptyState extends PureComponent {
  render() {
    return (
      <View style={styles.wrapper}>
        <Text style={styles.title}>{this.props.title}</Text>
        <Text style={styles.body}>{this.props.body}</Text>
      </View>
    );
  }
}
