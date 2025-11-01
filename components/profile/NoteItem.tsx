import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Animated,
} from 'react-native';
import { format } from 'date-fns';

interface Note {
  id: string;
  text: string;
  timestamp: number;
}

interface NoteItemProps {
  note: Note;
  isEditMode: boolean;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
}

const NoteItem = ({ note, isEditMode, onDelete, onUpdate }: NoteItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(note.text);

  const handleSave = () => {
    onUpdate(note.id, editedText);
    setIsEditing(false);
  };

  return (
    <Animated.View style={styles.container}>
      {isEditing ? (
        <View style={styles.editContainer}>
          <TextInput
            style={styles.input}
            value={editedText}
            onChangeText={setEditedText}
            multiline
            autoFocus
          />
          <View style={styles.editActions}>
            <TouchableOpacity onPress={() => setIsEditing(false)}>
              <Text style={styles.cancelButton}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSave}>
              <Text style={styles.saveButton}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <>
          <Text style={styles.text}>{note.text}</Text>
          <Text style={styles.timestamp}>
            {format(note.timestamp, 'MMM d, yyyy h:mm a')}
          </Text>
          {isEditMode && (
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => setIsEditing(true)}>
                <Text style={styles.editButton}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onDelete(note.id)}>
                <Text style={styles.deleteButton}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  text: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  timestamp: {
    fontSize: 12,
    color: '#888',
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  editButton: {
    color: '#007AFF',
    marginRight: 16,
  },
  deleteButton: {
    color: '#FF3B30',
  },
  editContainer: {
    flex: 1,
  },
  input: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    padding: 0,
  },
  editActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  saveButton: {
    color: '#007AFF',
    fontWeight: '600',
  },
  cancelButton: {
    color: '#888',
    marginRight: 16,
  },
});

export default NoteItem;