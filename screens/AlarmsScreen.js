import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AlarmsScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Alarms</Text>
    <Text>Here you can schedule and view alarms.</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
});

export default AlarmsScreen;
