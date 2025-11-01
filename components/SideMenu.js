import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;

const SideMenu = ({ open, onClose, onSelect }) => {
  const translateX = useRef(new Animated.Value(-SCREEN_WIDTH * 0.75)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: open ? 0 : -SCREEN_WIDTH * 0.75,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [open, translateX]);

  return (
    <Animated.View pointerEvents={open ? 'auto' : 'none'} style={[styles.container, { transform: [{ translateX }] }]}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Menu</Text>
      </View>

      <TouchableOpacity style={styles.item} onPress={() => { onSelect('home'); onClose(); }}>
        <Text style={styles.itemText}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item} onPress={() => { onSelect('alarms'); onClose(); }}>
        <Text style={styles.itemText}>Goals</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item} onPress={() => { onSelect('settings'); onClose(); }}>
        <Text style={styles.itemText}>Settings</Text>
      </TouchableOpacity>

      <View style={styles.spacer} />

      <TouchableOpacity style={styles.close} onPress={onClose}>
        <Text style={styles.closeText}>Close</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: SCREEN_WIDTH * 0.75,
    backgroundColor: '#fff',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    zIndex: 999,
    paddingTop: 48,
  },
  header: { paddingHorizontal: 16, paddingBottom: 12 },
  headerText: { fontSize: 20, fontWeight: '700' },
  item: { paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemText: { fontSize: 16 },
  spacer: { flex: 1 },
  close: { padding: 14, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#eee' },
  closeText: { color: '#007aff' },
});

export default SideMenu;
