import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ url }) => {
  const page = Number(url.searchParams.get('page') || '1');
  const search = url.searchParams.get('search') || undefined;
  const limit = 10;

  try {
    const res = await api.getArticles({ page, limit, search });
    return {
      articles: res.data || [],
      pagination: res.meta || { totalItems: 0, totalPages: 0, currentPage: page, limit }
    };
  } catch (error) {
    console.error('Failed to load articles:', error);
    return {
      articles: [],
      pagination: { totalItems: 0, totalPages: 0, currentPage: page, limit }
    };
  }
};
