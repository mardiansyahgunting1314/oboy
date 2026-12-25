import React from 'react';
import {StyleSheet, Text} from 'react-native';

const DemoNote = ({children, style}) => (
  <Text style={[styles.note, style]}>{children}</Text>
);

const styles = StyleSheet.create({
  note: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
    fontSize: 13,
    color: '#5f4300',
    backgroundColor: '#fff1d6',
  },
});

export default DemoNote;
