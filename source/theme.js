import {Platform, StatusBar} from 'react-native';

export const colors = {
  primary: '#00a64a',
  primaryDark: '#007a37',
  primarySoft: '#e3f6ea',
  text: '#262626',
  muted: '#6b6b6b',
  line: '#e4e4e4',
  background: '#f5f6f5',
  surface: '#ffffff',
  danger: '#c62828',
  star: '#f5a623',
};

export const TOP_INSET =
  Platform.OS === 'android' ? StatusBar.currentHeight ?? 24 : 50;
