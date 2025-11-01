import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Text,
  FlatList,
  TextInput,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

import ProfileHeader from '../components/profile/ProfileHeader';
import NoteItem from '../components/profile/NoteItem';
import IdeaChip from '../components/profile/IdeaChip';
import storage, { ProfileData, Note, Idea } from '../Service/storage';

const initialLayout = { width: Dimensions.get('window').width };

const ProfileScreen = () => {
  // Tab Navigation State
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'current', title: 'You' },
    { key: 'aspirational', title: 'The One You Wanna Be' },
  ]);

  // Edit Mode State
  const [isEditMode, setIsEditMode] = useState(false);

  // Data State
  const [currentProfile, setCurrentProfile] = useState<ProfileData>({
    name: '',
    bio: '',
  });
  const [aspirationalProfile, setAspirationalProfile] = useState<ProfileData>({
    name: '',
    bio: '',
  });
  const [currentNotes, setCurrentNotes] = useState<Note[]>([]);
  const [aspirationalNotes, setAspirationalNotes] = useState<Note[]>([]);
  const [currentIdeas, setCurrentIdeas] = useState<Idea[]>([]);
  const [aspirationalIdeas, setAspirationalIdeas] = useState<Idea[]>([]);
  const [newNote, setNewNote] = useState('');

  // Load Data
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [
      currentProfileData,
      aspirationalProfileData,
      currentNotesData,
      aspirationalNotesData,
      currentIdeasData,
      aspirationalIdeasData,
    ] = await Promise.all([
      storage.getProfile(false),
      storage.getProfile(true),
      storage.getNotes(false),
      storage.getNotes(true),
      storage.getIdeas(false),
      storage.getIdeas(true),
    ]);

    setCurrentProfile(currentProfileData || { name: '', bio: '' });
    setAspirationalProfile(aspirationalProfileData || { name: '', bio: '' });
    setCurrentNotes(currentNotesData || []);
    setAspirationalNotes(aspirationalNotesData || []);
    setCurrentIdeas(currentIdeasData || []);
    setAspirationalIdeas(aspirationalIdeasData || []);
  };

  // Handlers
  const handleAddNote = useCallback(async (isAspirational: boolean) => {
    if (!newNote.trim()) return;

    const newNoteObj: Note = {
      id: Date.now().toString(),
      text: newNote.trim(),
      timestamp: Date.now(),
    };

    const updatedNotes = isAspirational
      ? [...aspirationalNotes, newNoteObj]
      : [...currentNotes, newNoteObj];

    if (isAspirational) {
      setAspirationalNotes(updatedNotes);
      await storage.saveNotes(updatedNotes, true);
    } else {
      setCurrentNotes(updatedNotes);
      await storage.saveNotes(updatedNotes, false);
    }

    setNewNote('');
    ReactNativeHapticFeedback.trigger('impactLight');
  }, [newNote, currentNotes, aspirationalNotes]);

  const handleUpdateProfile = useCallback(async (data: ProfileData, isAspirational: boolean) => {
    if (isAspirational) {
      setAspirationalProfile(data);
      await storage.saveProfile(data, true);
    } else {
      setCurrentProfile(data);
      await storage.saveProfile(data, false);
    }
  }, []);

  const handleDeleteNote = useCallback(async (id: string, isAspirational: boolean) => {
    const updatedNotes = isAspirational
      ? aspirationalNotes.filter(note => note.id !== id)
      : currentNotes.filter(note => note.id !== id);

    if (isAspirational) {
      setAspirationalNotes(updatedNotes);
      await storage.saveNotes(updatedNotes, true);
    } else {
      setCurrentNotes(updatedNotes);
      await storage.saveNotes(updatedNotes, false);
    }

    ReactNativeHapticFeedback.trigger('notificationSuccess');
  }, [currentNotes, aspirationalNotes]);

  const handleUpdateNote = useCallback(async (id: string, text: string, isAspirational: boolean) => {
    const updatedNotes = isAspirational
      ? aspirationalNotes.map(note => (note.id === id ? { ...note, text } : note))
      : currentNotes.map(note => (note.id === id ? { ...note, text } : note));

    if (isAspirational) {
      setAspirationalNotes(updatedNotes);
      await storage.saveNotes(updatedNotes, true);
    } else {
      setCurrentNotes(updatedNotes);
      await storage.saveNotes(updatedNotes, false);
    }
  }, [currentNotes, aspirationalNotes]);

  // Tab Scene Components
  const renderScene = SceneMap({
    current: () => (
      <TabContent
        profile={currentProfile}
        notes={currentNotes}
        ideas={currentIdeas}
        isEditMode={isEditMode}
        onUpdateProfile={(data) => handleUpdateProfile(data, false)}
        onDeleteNote={(id) => handleDeleteNote(id, false)}
        onUpdateNote={(id, text) => handleUpdateNote(id, text, false)}
        onAddNote={() => handleAddNote(false)}
        newNote={newNote}
        setNewNote={setNewNote}
      />
    ),
    aspirational: () => (
      <TabContent
        profile={aspirationalProfile}
        notes={aspirationalNotes}
        ideas={aspirationalIdeas}
        isEditMode={isEditMode}
        onUpdateProfile={(data) => handleUpdateProfile(data, true)}
        onDeleteNote={(id) => handleDeleteNote(id, true)}
        onUpdateNote={(id, text) => handleUpdateNote(id, text, true)}
        onAddNote={() => handleAddNote(true)}
        newNote={newNote}
        setNewNote={setNewNote}
      />
    ),
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity
          onPress={() => setIsEditMode(!isEditMode)}
          style={styles.editButton}
        >
          <Text style={styles.editButtonText}>
            {isEditMode ? 'Done' : 'Edit'}
          </Text>
        </TouchableOpacity>
      </View>

      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={initialLayout}
        renderTabBar={props => (
          <View style={styles.tabBar}>
            {routes.map((route, i) => (
              <TouchableOpacity
                key={route.key}
                style={[
                  styles.tabButton,
                  i === index && styles.tabButtonActive,
                ]}
                onPress={() => setIndex(i)}
              >
                <Text
                  style={[
                    styles.tabText,
                    i === index && styles.tabTextActive,
                  ]}
                >
                  {route.title}
                </Text>
                {i === index && <View style={styles.indicator} />}
              </TouchableOpacity>
            ))}
          </View>
        )}
      />
    </SafeAreaView>
  );
};

// Tab Content Component
interface TabContentProps {
  profile: ProfileData;
  notes: Note[];
  ideas: Idea[];
  isEditMode: boolean;
  onUpdateProfile: (data: ProfileData) => void;
  onDeleteNote: (id: string) => void;
  onUpdateNote: (id: string, text: string) => void;
  onAddNote: () => void;
  newNote: string;
  setNewNote: (text: string) => void;
}

const TabContent = ({
  profile,
  notes,
  ideas,
  isEditMode,
  onUpdateProfile,
  onDeleteNote,
  onUpdateNote,
  onAddNote,
  newNote,
  setNewNote,
}: TabContentProps) => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.tabContent}
    >
      <ProfileHeader
        data={profile}
        isEditMode={isEditMode}
        onUpdate={onUpdateProfile}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={newNote}
          onChangeText={setNewNote}
          placeholder="Add a new note..."
          multiline
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={onAddNote}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <NoteItem
            note={item}
            isEditMode={isEditMode}
            onDelete={onDeleteNote}
            onUpdate={onUpdateNote}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  editButton: {
    padding: 8,
  },
  editButtonText: {
    color: '#1976D2',
    fontSize: 16,
    fontWeight: '600',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    position: 'relative',
  },
  tabButtonActive: {
    backgroundColor: 'rgba(25, 118, 210, 0.05)',
  },
  tabText: {
    fontWeight: '600',
    fontSize: 14,
    color: '#666',
  },
  tabTextActive: {
    color: '#1976D2',
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#1976D2',
  },
  tabContent: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  input: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
    marginRight: 12,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#1976D2',
    borderRadius: 8,
    padding: 12,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
  },
});

export default ProfileScreen;