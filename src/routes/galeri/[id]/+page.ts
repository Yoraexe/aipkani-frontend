import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
  try {
    const res = await api.getAlbumMedia(params.id);
    return {
      media: res.data || []
    };
  } catch (error) {
    console.error('Failed to load album media:', error);
    return {
      media: []
    };
  }
};
