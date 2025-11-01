import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Animated,
} from 'react-native';

interface Idea {
  id: string;
  text: string;
}

interface IdeaChipProps {
  idea: Idea;
  isEditMode: boolean;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
}

const IdeaChip = ({ idea, isEditMode, onDelete, onUpdate }: IdeaChipProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(idea.text);

  const handleSave = () => {
    onUpdate(idea.id, editedText);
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
            autoFocus
            onBlur={handleSave}
            onSubmitEditing={handleSave}
          />
        </View>
      ) : (
        <TouchableOpacity
          onPress={() => isEditMode && setIsEditing(true)}
          style={styles.chip}
        >
          <Text style={styles.text}>{idea.text}</Text>
          {isEditMode && (
            <TouchableOpacity
              onPress={() => onDelete(idea.id)}
              style={styles.deleteButton}
            >
              <Text style={styles.deleteIcon}>×</Text>
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 4,
  },
  chip: {
    backgroundColor: '#E3F2FD',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    color: '#1976D2',
    fontSize: 14,
    fontWeight: '500',
  },
  editContainer: {
    backgroundColor: '#E3F2FD',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  input: {
    color: '#1976D2',
    fontSize: 14,
    fontWeight: '500',
    padding: 0,
    minWidth: 80,
  },
  deleteButton: {
    marginLeft: 8,
    padding: 4,
  },
  deleteIcon: {
    color: '#1976D2',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default IdeaChip;