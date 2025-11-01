import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  CURRENT_PROFILE: '@profile/current',
  ASPIRATIONAL_PROFILE: '@profile/aspirational',
  CURRENT_NOTES: '@notes/current',
  ASPIRATIONAL_NOTES: '@notes/aspirational',
  CURRENT_IDEAS: '@ideas/current',
  ASPIRATIONAL_IDEAS: '@ideas/aspirational',
};

export interface ProfileData {
  name: string;
  bio: string;
  avatar?: string;
}

export interface Note {
  id: string;
  text: string;
  timestamp: number;
}

export interface Idea {
  id: string;
  text: string;
}

export const storage = {
  // Profile Data
  saveProfile: async (data: ProfileData, isAspirational: boolean) => {
    const key = isAspirational ? STORAGE_KEYS.ASPIRATIONAL_PROFILE : STORAGE_KEYS.CURRENT_PROFILE;
    await AsyncStorage.setItem(key, JSON.stringify(data));
  },

  getProfile: async (isAspirational: boolean): Promise<ProfileData | null> => {
    const key = isAspirational ? STORAGE_KEYS.ASPIRATIONAL_PROFILE : STORAGE_KEYS.CURRENT_PROFILE;
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  },

  // Notes
  saveNotes: async (notes: Note[], isAspirational: boolean) => {
    const key = isAspirational ? STORAGE_KEYS.ASPIRATIONAL_NOTES : STORAGE_KEYS.CURRENT_NOTES;
    await AsyncStorage.setItem(key, JSON.stringify(notes));
  },

  getNotes: async (isAspirational: boolean): Promise<Note[]> => {
    const key = isAspirational ? STORAGE_KEYS.ASPIRATIONAL_NOTES : STORAGE_KEYS.CURRENT_NOTES;
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },

  // Ideas
  saveIdeas: async (ideas: Idea[], isAspirational: boolean) => {
    const key = isAspirational ? STORAGE_KEYS.ASPIRATIONAL_IDEAS : STORAGE_KEYS.CURRENT_IDEAS;
    await AsyncStorage.setItem(key, JSON.stringify(ideas));
  },

  getIdeas: async (isAspirational: boolean): Promise<Idea[]> => {
    const key = isAspirational ? STORAGE_KEYS.ASPIRATIONAL_IDEAS : STORAGE_KEYS.CURRENT_IDEAS;
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },

  // Helper to clear all data (for testing/reset)
  clearAll: async () => {
    const keys = Object.values(STORAGE_KEYS);
    await AsyncStorage.multiRemove(keys);
  },
};

export default storage;