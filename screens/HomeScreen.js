import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@mytoapp_todos_v1';

const HomeScreen = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');

  // load todos
  const load = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) setTodos(JSON.parse(raw));
    } catch (e) {
      console.warn('Failed to load todos', e);
    }
  }, []);

  // persist todos
  const persist = useCallback(async (nextTodos) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextTodos));
    } catch (e) {
      console.warn('Failed to save todos', e);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const addTodo = async () => {
    if (!text.trim()) return;
    const item = { id: Date.now().toString(), text: text.trim(), completed: false };
    const next = [item, ...todos];
    setTodos(next);
    setText('');
    await persist(next);
  };

  const toggle = async (id) => {
    const next = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    setTodos(next);
    await persist(next);
  };

  const remove = (id) => {
    Alert.alert('Delete', 'Delete this todo?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const next = todos.filter((t) => t.id !== id);
          setTodos(next);
          await persist(next);
        },
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <TouchableOpacity onPress={() => toggle(item.id)} style={styles.checkbox}>
        <Text style={{ fontSize: 16 }}>{item.completed ? '✓' : ''}</Text>
      </TouchableOpacity>
      <Text style={[styles.itemText, item.completed && styles.completed]}>{item.text}</Text>
      <TouchableOpacity onPress={() => remove(item.id)} style={styles.delete}>
        <Text style={{ color: '#c00' }}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>

      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Add a todo"
          style={styles.input}
          onSubmitEditing={addTodo}
          returnKeyType="done"
        />
        <TouchableOpacity onPress={addTodo} style={styles.addButton} accessibilityLabel="Add todo">
          <Text style={styles.addText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 120 }}
        ListEmptyComponent={<Text style={styles.empty}>No todos yet — add one above.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 12 },
  inputRow: { flexDirection: 'row', marginBottom: 12 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 6, paddingHorizontal: 12, height: 44 },
  addButton: { marginLeft: 8, backgroundColor: '#007aff', borderRadius: 6, paddingHorizontal: 12, justifyContent: 'center' },
  addText: { color: '#fff', fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  checkbox: { width: 36, height: 36, borderRadius: 6, borderWidth: 1, borderColor: '#ddd', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  itemText: { flex: 1, fontSize: 16 },
  completed: { textDecorationLine: 'line-through', color: '#999' },
  delete: { paddingHorizontal: 8 },
  empty: { color: '#666', fontStyle: 'italic', marginTop: 12 },
});

export default HomeScreen;
