import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';

const BurgerBar = ({ onPress, color = '#111', size = 28 }) => (
  <TouchableOpacity onPress={onPress} style={styles.touch} accessibilityLabel="Open menu">
    <View style={[styles.line, { backgroundColor: color, width: size }]} />
    <View style={[styles.line, { backgroundColor: color, width: size }]} />
    <View style={[styles.line, { backgroundColor: color, width: size }]} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  touch: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  line: {
    height: 3,
    borderRadius: 2,
    marginVertical: 2,
  },
});

export default BurgerBar;
