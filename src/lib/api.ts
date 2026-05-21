// Tujuan: Menyediakan abstraksi dan fungsi pembantu untuk melakukan pemanggilan HTTP ke backend API.
// Caller: Komponen SvelteKit atau Store yang membutuhkan data dari backend.
// Dependensi: Fetch API bawaan browser/node.
// Main Functions: api (object berisi method getNews, getArticles, getInstitutions, dll).
// Side Effects: HTTP calls ke backend (Network I/O).

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8787';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}

async function request<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('aipkani_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: { ...headers, ...options?.headers as any },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Network error' }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  // User Management endpoints (Superadmin)
  getUsers: () => request<any[]>('/api/v1/users'),
  createUser: (data: any) => request<any>('/api/v1/users', { method: 'POST', body: JSON.stringify(data) }),
  deleteUser: (id: string) => request<any>(`/api/v1/users/${id}`, { method: 'DELETE' }),

  // Public endpoints
  getNews: (page = 1, limit = 6) => 
    request<any[]>(`/api/v1/news?page=${page}&limit=${limit}`),

  getNewsById: (id: string) =>
    request<any>(`/api/v1/news/${id}`),

  createNews: (data: any) =>
    request<any>('/api/v1/news', { method: 'POST', body: JSON.stringify(data) }),

  updateNews: (id: string, data: any) =>
    request<any>(`/api/v1/news/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  deleteNews: (id: string) =>
    request<any>(`/api/v1/news/${id}`, { method: 'DELETE' }),

  getArticles: (params?: { page?: number; limit?: number; search?: string; year?: number; journal?: string; type?: string }) => {
    const q = new URLSearchParams();
    q.set('page', String(params?.page ?? 1));
    q.set('limit', String(params?.limit ?? 10));
    if (params?.search) q.set('search', params.search);
    if (params?.year) q.set('year', String(params.year));
    if (params?.journal) q.set('journal', params.journal);
    if (params?.type) q.set('type', params.type);
    return request<any[]>(`/api/v1/articles?${q.toString()}`);
  },

  getArticleById: (id: string) =>
    request<any>(`/api/v1/articles/${id}`),

  createArticle: (data: any) =>
    request<any>('/api/v1/articles', { method: 'POST', body: JSON.stringify(data) }),

  updateArticle: (id: string, data: any) =>
    request<any>(`/api/v1/articles/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  deleteArticle: (id: string) =>
    request<any>(`/api/v1/articles/${id}`, { method: 'DELETE' }),

  getInstitutions: () =>
    request<any[]>('/api/v1/institutions'),

  createInstitution: (data: any) =>
    request<any>('/api/v1/institutions', { method: 'POST', body: JSON.stringify(data) }),

  updateInstitution: (id: string, data: any) =>
    request<any>(`/api/v1/institutions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  deleteInstitution: (id: string) =>
    request<any>(`/api/v1/institutions/${id}`, { method: 'DELETE' }),

  getInstitutionStats: () =>
    request<{ totalInstitutions: number; totalStudents: number }>('/api/v1/institutions/stats'),

  getProfiles: () =>
    request<any[]>('/api/v1/profiles'),

  updateProfile: (id: string, data: { title?: string; content?: string }) =>
    request<any>(`/api/v1/profiles/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  createProfile: (data: { title: string; content: string }) =>
    request<any>('/api/v1/profiles', { method: 'POST', body: JSON.stringify(data) }),

  getStructures: () =>
    request<any[]>('/api/v1/structures'),

  createStructure: (data: { name: string; position: string; imageUrl?: string; orderIndex: number }) =>
    request<any>('/api/v1/structures', { method: 'POST', body: JSON.stringify(data) }),

  deleteStructure: (id: string) =>
    request<any>(`/api/v1/structures/${id}`, { method: 'DELETE' }),

  getContacts: () =>
    request<any>('/api/v1/contacts'),

  updateContacts: (data: { address: string; email: string; phoneNumber: string; mapUrl?: string }) =>
    request<any>('/api/v1/contacts', { method: 'PUT', body: JSON.stringify(data) }),

  getHomepage: () =>
    request<any[]>('/api/v1/homepage'),

  getAlbums: () =>
    request<any[]>('/api/v1/gallery/albums'),

  createAlbum: (data: { title: string; description?: string }) =>
    request<any>('/api/v1/gallery/albums', { method: 'POST', body: JSON.stringify(data) }),

  deleteAlbum: (id: string) =>
    request<any>(`/api/v1/gallery/albums/${id}`, { method: 'DELETE' }),

  getAlbumMedia: (albumId: string) =>
    request<any[]>(`/api/v1/gallery/albums/${albumId}/media`),

  addMediaToAlbum: (albumId: string, data: { title: string; mediaType: 'jpg'|'png'|'mp4'; url: string }) =>
    request<any>(`/api/v1/gallery/albums/${albumId}/media`, { method: 'POST', body: JSON.stringify(data) }),

  deleteMedia: (id: string) =>
    request<any>(`/api/v1/gallery/media/${id}`, { method: 'DELETE' }),

  getDocuments: (page = 1, limit = 10) =>
    request<any[]>(`/api/v1/documents?page=${page}&limit=${limit}`),

  createDocument: (data: { title: string; pdfUrl: string }) =>
    request<any>('/api/v1/documents', { method: 'POST', body: JSON.stringify(data) }),

  deleteDocument: (id: string) =>
    request<any>(`/api/v1/documents/${id}`, { method: 'DELETE' }),
};
