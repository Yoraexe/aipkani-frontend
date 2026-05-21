import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  try {
    const [profilesRes, contactsRes] = await Promise.all([
      api.getProfiles().catch(() => ({ data: [] })),
      api.getContacts().catch(() => ({ data: null }))
    ]);

    return {
      profiles: profilesRes.data || [],
      contacts: contactsRes.data || { address: '', email: '', phoneNumber: '' }
    };
  } catch (error) {
    return {
      profiles: [],
      contacts: { address: '', email: '', phoneNumber: '' }
    };
  }
};
