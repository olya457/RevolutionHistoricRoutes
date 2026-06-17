import {Platform} from 'react-native';

export const colors = {
  background: '#282e57ff',
  backgroundAlt: '#100622',
  panel: '#11183c',
  panelSoft: '#1b2451',
  panelStrong: '#252f63',
  border: '#2f3c7f',
  borderActive: '#8f6cff',
  primary: '#6b67ff',
  primaryStrong: '#9440ff',
  text: '#f4f2ff',
  textMuted: '#9ba4cf',
  textDim: '#777fae',
  green: '#37c26a',
  red: '#e45465',
  shadow: '#000000',
};

export const spacing = {
  pageX: 20,
  navBottom: Platform.OS === 'android' ? 30 : 20,
  androidTop: Platform.OS === 'android' ? 30 : 22,
};

export const radii = {
  sm: 8,
  md: 12,
  lg: 18,
};
