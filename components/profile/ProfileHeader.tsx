import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';

interface ProfileData {
  name: string;
  bio: string;
  avatar?: string;
}

interface ProfileHeaderProps {
  data: ProfileData;
  isEditMode: boolean;
  onUpdate: (data: ProfileData) => void;
}

const ProfileHeader = ({ data, isEditMode, onUpdate }: ProfileHeaderProps) => {
  const [editedName, setEditedName] = useState(data.name);
  const [editedBio, setEditedBio] = useState(data.bio);

  const handleSave = () => {
    onUpdate({
      ...data,
      name: editedName,
      bio: editedBio,
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.avatarContainer}>
        {data.avatar ? (
          <Image source={{ uri: data.avatar }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>
              {data.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        {isEditMode && (
          <View style={styles.editOverlay}>
            <Text style={styles.editText}>Edit</Text>
          </View>
        )}
      </TouchableOpacity>

      <View style={styles.infoContainer}>
        {isEditMode ? (
          <>
            <TextInput
              style={styles.nameInput}
              value={editedName}
              onChangeText={setEditedName}
              onBlur={handleSave}
              placeholder="Your name"
            />
            <TextInput
              style={styles.bioInput}
              value={editedBio}
              onChangeText={setEditedBio}
              onBlur={handleSave}
              placeholder="Add a short bio"
              multiline
            />
          </>
        ) : (
          <>
            <Text style={styles.name}>{data.name}</Text>
            <Text style={styles.bio}>{data.bio}</Text>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 36,
    color: '#1976D2',
    fontWeight: 'bold',
  },
  editOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingVertical: 4,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  editText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 12,
  },
  infoContainer: {
    alignItems: 'center',
    width: '100%',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  bio: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  nameInput: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  bioInput: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default ProfileHeader;