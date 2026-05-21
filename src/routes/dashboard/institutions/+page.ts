import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  try {
    const res = await api.getInstitutions();
    return {
      institutions: res.data || []
    };
  } catch (error) {
    return {
      institutions: []
    };
  }
};
