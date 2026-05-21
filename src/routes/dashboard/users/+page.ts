import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  try {
    const res = await api.getUsers();
    return {
      users: res.data || []
    };
  } catch (error) {
    console.error('Failed to load users:', error);
    return {
      users: []
    };
  }
};
