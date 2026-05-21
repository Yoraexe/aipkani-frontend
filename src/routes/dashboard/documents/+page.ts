import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ url }) => {
  const page = Number(url.searchParams.get('page') || '1');
  const limit = 50;

  try {
    const res = await api.getDocuments(page, limit);
    return {
      documents: res.data || [],
      pagination: res.meta || { totalItems: 0, totalPages: 0, currentPage: page, limit }
    };
  } catch (error) {
    return {
      documents: [],
      pagination: { totalItems: 0, totalPages: 0, currentPage: page, limit }
    };
  }
};
