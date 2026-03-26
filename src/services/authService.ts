import { apiClient } from './apiClient';
import type {
  SignupPayload,
  SigninPayload,
  ChangePasswordPayload,
  UpdateProfilePayload,
} from '@/types';

export const authService = {
  signup: (payload: SignupPayload) =>
    apiClient.post('/user/signup', payload),

  signin: (payload: SigninPayload) =>
    apiClient.post('/user/signin', payload),

  signout: () =>
    apiClient.post('/user/signout'),

  getProfile: () =>
    apiClient.get('/user/profile'),

  updateProfile: (payload: UpdateProfilePayload) => {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined) formData.append(key, value as any);
    });

    return apiClient.patch('/user/profile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  changePassword: (payload: ChangePasswordPayload) =>
    apiClient.patch('/user/change-password', payload),

  deleteAccount: () =>
    apiClient.delete('/user/account'),
};