import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ url }) => {
  const page = Number(url.searchParams.get('page') || '1');
  const limit = 20; // 20 per page for dashboard

  try {
    const res = await api.getNews(page, limit);
    return {
      news: res.data || [],
      pagination: res.meta || { totalItems: 0, totalPages: 0, currentPage: page, limit }
    };
  } catch (error) {
    return {
      news: [],
      pagination: { totalItems: 0, totalPages: 0, currentPage: page, limit }
    };
  }
};
