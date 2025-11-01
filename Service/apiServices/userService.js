import HttpService from '../service';

// API endpoints
const ENDPOINTS = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  USER_PROFILE: '/user/profile',
  UPDATE_PROFILE: '/user/profile/update',
};

class UserService {
  // Login user
  static login = async (credentials) => {
    try {
      return await HttpService.post(ENDPOINTS.LOGIN, credentials);
    } catch (error) {
      throw error;
    }
  };

  // Register user
  static register = async (userData) => {
    try {
      return await HttpService.post(ENDPOINTS.REGISTER, userData);
    } catch (error) {
      throw error;
    }
  };

  // Get user profile
  static getUserProfile = async () => {
    try {
      return await HttpService.get(ENDPOINTS.USER_PROFILE);
    } catch (error) {
      throw error;
    }
  };

  // Update user profile
  static updateProfile = async (profileData) => {
    try {
      return await HttpService.put(ENDPOINTS.UPDATE_PROFILE, profileData);
    } catch (error) {
      throw error;
    }
  };
}

export default UserService;