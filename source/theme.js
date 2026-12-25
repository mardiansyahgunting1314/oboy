import {Platform, StatusBar} from 'react-native';

export const colors = {
  primary: '#4338ca',
  primarySoft: '#ecebfd',
  text: '#26263a',
  muted: '#5c5c66',
  line: '#dcdce6',
  background: '#f4f4f9',
  danger: '#c62828',
  white: '#ffffff',
};

// The status bar is translucent, so screens have to leave room for it.
export const topInset =
  Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 47;
