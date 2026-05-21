import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  const [newsRes, statsRes, articlesRes] = await Promise.allSettled([
    api.getNews(1, 3),
    api.getInstitutionStats(),
    api.getArticles({ limit: 1 })
  ]);

  return {
    latestNews: newsRes.status === 'fulfilled' ? (newsRes.value.data || []) : [],
    stats: statsRes.status === 'fulfilled' ? (statsRes.value.data || { totalInstitutions: 0, totalStudents: 0 }) : { totalInstitutions: 0, totalStudents: 0 },
    totalArticles: articlesRes.status === 'fulfilled' ? (articlesRes.value.meta?.totalItems || 0) : 0
  };
};
