import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  try {
    const [profilesRes, structuresRes, contactsRes] = await Promise.all([
      api.getProfiles().catch(() => ({ data: [] })),
      api.getStructures().catch(() => ({ data: [] })),
      api.getContacts().catch(() => ({ data: {} }))
    ]);

    // Assuming getProfiles returns an array and we need the first active one for about/visi/misi
    // or maybe it returns different types of profile data. We will pass it down.
    return {
      profiles: profilesRes.data || [],
      structures: structuresRes.data || [],
      contacts: contactsRes.data || {}
    };
  } catch (error) {
    console.error('Failed to load profile data:', error);
    return {
      profiles: [],
      structures: [],
      contacts: {}
    };
  }
};
