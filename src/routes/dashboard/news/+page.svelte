<script lang="ts">
  import { api } from '$lib/api';
  
  let { data } = $props();
  let newsList = $state(data.news || []);
  let pagination = $state(data.pagination);
  
  let isSaving = $state(false);
  let successMsg = $state('');
  
  // Form state
  let showForm = $state(false);
  let isEditing = $state(false);
  let editingId = $state<string | null>(null);
  
  let formData = $state({
    title: '',
    content: '',
    coverImageUrl: ''
  });

  function resetForm() {
    formData = {
      title: '',
      content: '',
      coverImageUrl: ''
    };
    isEditing = false;
    editingId = null;
    showForm = false;
  }

  function editNews(item: any) {
    formData = {
      title: item.title,
      content: item.content,
      coverImageUrl: item.coverImageUrl || ''
    };
    isEditing = true;
    editingId = item.id;
    showForm = true;
  }

  async function handleSubmit(e: Event) {
    e.preventDefault();
    isSaving = true;
    try {
      if (isEditing && editingId) {
        const res = await api.updateNews(editingId, formData);
        newsList = newsList.map(i => i.id === editingId ? res.data : i);
        successMsg = 'Berita berhasil diperbarui!';
      } else {
        const res = await api.createNews(formData);
        newsList = [res.data, ...newsList];
        successMsg = 'Berita baru berhasil diterbitkan!';
      }
      
      resetForm();
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menyimpan berita: ' + e.message);
    } finally {
      isSaving = false;
    }
  }

  async function removeNews(id: string) {
    if (!confirm('Apakah Anda yakin ingin menghapus berita ini secara permanen?')) return;
    
    try {
      await api.deleteNews(id);
      newsList = newsList.filter(i => i.id !== id);
      successMsg = 'Berita berhasil dihapus!';
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menghapus berita: ' + e.message);
    }
  }
</script>

<svelte:head>
  <title>Kelola Berita — AIPKANI Admin</title>
</svelte:head>

<div class="dashboard-header">
  <div>
    <h2>📰 Manajemen Berita Nasional</h2>
    <p>Kelola publikasi informasi, edaran, dan berita kegiatan AIPKANI.</p>
  </div>
  <button class="btn btn-primary" onclick={() => { resetForm(); showForm = true; }}>+ Tulis Berita</button>
</div>

{#if successMsg}
  <div class="badge badge-success fade-in mb-6">{successMsg}</div>
{/if}

{#if showForm}
  <div class="card p-6 mb-8 form-card fade-in">
    <div class="flex-between mb-4">
      <h3 class="section-title">{isEditing ? 'Edit Berita' : 'Tulis Berita Baru'}</h3>
      <button class="btn btn-secondary btn-sm" onclick={resetForm}>Tutup</button>
    </div>
    
    <form onsubmit={handleSubmit} class="admin-form">
      <div class="form-group">
        <label for="title">Judul Berita</label>
        <input type="text" id="title" bind:value={formData.title} class="form-control" placeholder="Rapat Koordinasi Nasional..." required />
      </div>
      
      <div class="form-group">
        <label for="coverImageUrl">URL Cover Image (Opsional)</label>
        <input type="url" id="coverImageUrl" bind:value={formData.coverImageUrl} class="form-control" placeholder="https://..." />
      </div>

      <div class="form-group">
        <label for="content">Isi Berita</label>
        <textarea id="content" bind:value={formData.content} class="form-control" rows="10" placeholder="Tuliskan isi berita di sini..." required></textarea>
      </div>

      <div style="display: flex; justify-content: flex-end;">
        <button type="submit" class="btn btn-primary" disabled={isSaving}>
          {isSaving ? 'Menyimpan...' : 'Terbitkan Berita'}
        </button>
      </div>
    </form>
  </div>
{/if}

<div class="card p-0">
  <div class="table-responsive">
    <table class="data-table">
      <thead>
        <tr>
          <th>Tgl. Publikasi</th>
          <th>Judul Berita</th>
          <th>Gambar</th>
          <th class="text-right">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {#each newsList as item}
          <tr>
            <td class="whitespace-nowrap">{new Date(item.createdAt).toLocaleDateString('id-ID')}</td>
            <td class="font-bold">{item.title}</td>
            <td>
              {#if item.coverImageUrl}
                <a href={item.coverImageUrl} target="_blank" class="text-primary">Lihat Gambar</a>
              {:else}
                <span class="text-neutral-500">-</span>
              {/if}
            </td>
            <td class="text-right action-cell">
              <button class="btn-icon text-primary" onclick={() => editNews(item)} title="Edit">✏️</button>
              <button class="btn-icon text-danger" onclick={() => removeNews(item.id)} title="Hapus">🗑️</button>
            </td>
          </tr>
        {:else}
          <tr>
            <td colspan="4" class="text-center py-8 text-neutral-500">
              Belum ada berita yang diterbitkan.
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

<style>
  .dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-8);
  }
  
  .dashboard-header h2 {
    font-size: var(--font-size-2xl);
    font-weight: 800;
    color: var(--neutral-900);
    margin-bottom: var(--space-2);
  }

  .dashboard-header p { color: var(--neutral-500); }

  .p-6 { padding: var(--space-6); }
  .p-0 { padding: 0; }
  .mb-4 { margin-bottom: var(--space-4); }
  .mb-6 { margin-bottom: var(--space-6); }
  .mb-8 { margin-bottom: var(--space-8); }
  .py-8 { padding-top: var(--space-8); padding-bottom: var(--space-8); }
  .text-center { text-align: center; }
  .text-right { text-align: right; }
  .font-bold { font-weight: 700; color: var(--neutral-900); }
  .text-primary { color: var(--primary-600); }
  .whitespace-nowrap { white-space: nowrap; }
  
  .section-title {
    font-size: var(--font-size-lg);
    font-weight: 700;
    color: var(--neutral-900);
  }

  .flex-between {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .form-card {
    border-top: 4px solid var(--primary-500);
  }

  .form-group {
    margin-bottom: var(--space-4);
  }

  .form-group label {
    display: block;
    font-size: var(--font-size-sm);
    font-weight: 600;
    color: var(--neutral-700);
    margin-bottom: var(--space-2);
  }

  .form-control {
    width: 100%;
    padding: var(--space-3);
    border: 1px solid var(--neutral-300);
    border-radius: var(--radius-md);
    font-family: inherit;
    font-size: var(--font-size-sm);
    transition: all var(--transition-fast);
  }

  .form-control:focus {
    outline: none;
    border-color: var(--primary-500);
    box-shadow: 0 0 0 3px var(--primary-100);
  }

  /* Table Styles */
  .table-responsive { width: 100%; overflow-x: auto; }
  .data-table { width: 100%; border-collapse: collapse; text-align: left; }
  .data-table th, .data-table td {
    padding: var(--space-4) var(--space-6);
    border-bottom: 1px solid var(--neutral-200);
    font-size: var(--font-size-sm);
  }
  .data-table th {
    background: var(--neutral-50);
    font-weight: 600;
    color: var(--neutral-500);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: var(--font-size-xs);
  }
  .data-table tbody tr:hover { background: var(--surface-accent); }

  .btn-icon {
    background: transparent;
    border: none;
    cursor: pointer;
    font-size: 1.1rem;
    padding: var(--space-2);
    border-radius: var(--radius-sm);
    transition: background var(--transition-fast);
  }
  .btn-icon:hover { background: rgba(0,0,0,0.05); }
  .text-danger { color: #ef4444; }

  .badge-success {
    background: #dcfce7;
    color: #166534;
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius-md);
    font-weight: 600;
    font-size: var(--font-size-sm);
    display: inline-block;
  }

  .fade-in {
    animation: fadeIn 0.3s ease-in-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
</style>
