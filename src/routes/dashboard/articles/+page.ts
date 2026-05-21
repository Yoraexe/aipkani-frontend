import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ url }) => {
  const page = Number(url.searchParams.get('page') || '1');
  const limit = 20;

  try {
    const res = await api.getArticles({ page, limit });
    return {
      articles: res.data || [],
      pagination: res.meta || { totalItems: 0, totalPages: 0, currentPage: page, limit }
    };
  } catch (error) {
    return {
      articles: [],
      pagination: { totalItems: 0, totalPages: 0, currentPage: page, limit }
    };
  }
};
