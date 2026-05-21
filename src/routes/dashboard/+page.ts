import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  // Gunakan Promise.allSettled agar jika satu gagal, tidak merusak dashboard utama
  const [newsRes, articlesRes, instStatsRes, albumsRes, docsRes] = await Promise.allSettled([
    api.getNews(1, 1),
    api.getArticles({ page: 1, limit: 1 }),
    api.getInstitutionStats(),
    api.getAlbums(),
    api.getDocuments(1, 1)
  ]);

  return {
    stats: {
      news: newsRes.status === 'fulfilled' ? (newsRes.value.meta?.totalItems || 0) : 0,
      articles: articlesRes.status === 'fulfilled' ? (articlesRes.value.meta?.totalItems || 0) : 0,
      institutions: instStatsRes.status === 'fulfilled' ? (instStatsRes.value.data?.totalInstitutions || 0) : 0,
      students: instStatsRes.status === 'fulfilled' ? (instStatsRes.value.data?.totalStudents || 0) : 0,
      albums: albumsRes.status === 'fulfilled' ? (albumsRes.value.data?.length || 0) : 0,
      documents: docsRes.status === 'fulfilled' ? (docsRes.value.meta?.totalItems || 0) : 0,
    }
  };
};
