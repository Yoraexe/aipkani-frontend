import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  try {
    const res = await api.getStructures();
    return {
      structures: res.data || []
    };
  } catch (error) {
    return {
      structures: []
    };
  }
};
