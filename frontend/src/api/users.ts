import api from './client';
import type { User } from '../types';

export const usersApi = {
  async me(): Promise<User> {
    const { data } = await api.get<User>('/users/me');
    return data;
  },

  async updateProfile(name: string, avatar?: File): Promise<User> {
    const formData = new FormData();
    formData.append('name', name);
    if (avatar) formData.append('avatar', avatar);

    const { data } = await api.patch<User>('/users/me', formData);
    return data;
  },
};
