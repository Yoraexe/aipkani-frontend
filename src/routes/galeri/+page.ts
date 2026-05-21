import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  try {
    const res = await api.getAlbums();
    return {
      albums: res.data || []
    };
  } catch (error) {
    console.error('Failed to load gallery albums:', error);
    return {
      albums: []
    };
  }
};
