<script lang="ts">
  import { api } from '$lib/api';
  
  let { data } = $props();
  let articles = $state(data.articles || []);
  let pagination = $state(data.pagination);
  
  let isSaving = $state(false);
  let successMsg = $state('');
  
  // Form state
  let showForm = $state(false);
  let isEditing = $state(false);
  let editingId = $state<string | null>(null);
  
  let formData = $state({
    title: '',
    authorsNames: '',
    publicationYear: new Date().getFullYear(),
    journalName: '',
    articleType: 'Jurnal Nasional',
    abstractText: '',
    content: '',
    sourceUrl: '',
    pdfUrl: '',
    coverImageUrl: '',
    status: 'published' as 'draft' | 'pending_review' | 'published' | 'rejected',
    topics: [] as string[]
  });

  let rawTopics = $state('');

  function resetForm() {
    formData = {
      title: '',
      authorsNames: '',
      publicationYear: new Date().getFullYear(),
      journalName: '',
      articleType: 'Jurnal Nasional',
      abstractText: '',
      content: '',
      sourceUrl: '',
      pdfUrl: '',
      coverImageUrl: '',
      status: 'published',
      topics: []
    };
    rawTopics = '';
    isEditing = false;
    editingId = null;
    showForm = false;
  }

  function editArticle(item: any) {
    formData = {
      title: item.title,
      authorsNames: item.authorsNames,
      publicationYear: item.publicationYear,
      journalName: item.journalName,
      articleType: item.articleType || 'Jurnal Nasional',
      abstractText: item.abstractText,
      content: item.content || '',
      sourceUrl: item.sourceUrl || '',
      pdfUrl: item.pdfUrl || '',
      coverImageUrl: item.coverImageUrl || '',
      status: item.status || 'published',
      topics: item.topics || []
    };
    rawTopics = (item.topics || []).join(', ');
    isEditing = true;
    editingId = item.id;
    showForm = true;
  }

  async function handleSubmit(e: Event) {
    e.preventDefault();
    isSaving = true;
    
    formData.topics = rawTopics.split(',').map(t => t.trim()).filter(Boolean);

    try {
      if (isEditing && editingId) {
        const res = await api.updateArticle(editingId, formData);
        articles = articles.map(i => i.id === editingId ? res.data : i);
        successMsg = 'Artikel berhasil diperbarui!';
      } else {
        const res = await api.createArticle(formData);
        articles = [res.data, ...articles];
        successMsg = 'Artikel baru berhasil diunggah!';
      }
      
      resetForm();
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menyimpan artikel: ' + e.message);
    } finally {
      isSaving = false;
    }
  }

  async function removeArticle(id: string) {
    if (!confirm('Apakah Anda yakin ingin menghapus artikel ilmiah ini secara permanen?')) return;
    
    try {
      await api.deleteArticle(id);
      articles = articles.filter(i => i.id !== id);
      successMsg = 'Artikel berhasil dihapus!';
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menghapus artikel: ' + e.message);
    }
  }
</script>

<svelte:head>
  <title>Kelola Artikel Ilmiah — AIPKANI Admin</title>
</svelte:head>

<div class="dashboard-header">
  <div>
    <h2>📚 Manajemen Artikel Ilmiah & Jurnal</h2>
    <p>Kelola publikasi riset, jurnal terakreditasi, dan karya tulis keperawatan anestesi.</p>
  </div>
  <button class="btn btn-primary" onclick={() => { resetForm(); showForm = true; }}>+ Unggah Artikel</button>
</div>

{#if successMsg}
  <div class="badge badge-success fade-in mb-6">{successMsg}</div>
{/if}

{#if showForm}
  <div class="card p-6 mb-8 form-card fade-in">
    <div class="flex-between mb-4">
      <h3 class="section-title">{isEditing ? 'Edit Artikel' : 'Unggah Artikel Baru'}</h3>
      <button class="btn btn-secondary btn-sm" onclick={resetForm}>Tutup</button>
    </div>
    
    <form onsubmit={handleSubmit} class="admin-form grid grid-2 gap-6">
      <div class="form-group" style="grid-column: 1 / -1;">
        <label for="title">Judul Artikel Ilmiah</label>
        <input type="text" id="title" bind:value={formData.title} class="form-control" placeholder="Pengaruh Pemberian..." required />
      </div>
      
      <div class="form-group">
        <label for="authors">Nama Penulis (Pisahkan dengan koma)</label>
        <input type="text" id="authors" bind:value={formData.authorsNames} class="form-control" placeholder="Dr. A, Prof. B..." required />
      </div>

      <div class="form-group">
        <label for="journal">Nama Jurnal / Prosiding</label>
        <input type="text" id="journal" bind:value={formData.journalName} class="form-control" required />
      </div>

      <div class="form-group">
        <label for="year">Tahun Publikasi</label>
        <input type="number" id="year" bind:value={formData.publicationYear} class="form-control" min="2000" max="2100" required />
      </div>

      <div class="form-group">
        <label for="type">Tipe Artikel</label>
        <select id="type" bind:value={formData.articleType} class="form-control" required>
          <option value="Jurnal Nasional">Jurnal Nasional</option>
          <option value="Jurnal Internasional">Jurnal Internasional</option>
          <option value="Prosiding">Prosiding Seminar</option>
          <option value="Skripsi/Tesis">Skripsi / Tesis / Disertasi</option>
        </select>
      </div>

      <div class="form-group" style="grid-column: 1 / -1;">
        <label for="abstract">Abstrak</label>
        <textarea id="abstract" bind:value={formData.abstractText} class="form-control" rows="5" required></textarea>
      </div>

      <div class="form-group">
        <label for="status">Status Publikasi</label>
        <select id="status" bind:value={formData.status} class="form-control" required>
          <option value="published">Diterbitkan (Published)</option>
          <option value="pending_review">Menunggu Review</option>
          <option value="draft">Draft</option>
          <option value="rejected">Ditolak</option>
        </select>
      </div>

      <div class="form-group">
        <label for="topics">Topik / Kata Kunci (Pisahkan dengan koma)</label>
        <input type="text" id="topics" bind:value={rawTopics} class="form-control" placeholder="Anestesi Regional, Nyeri..." />
      </div>

      <div class="form-group">
        <label for="pdfUrl">URL File PDF (Opsional)</label>
        <input type="url" id="pdfUrl" bind:value={formData.pdfUrl} class="form-control" placeholder="https://..." />
      </div>

      <div class="form-group">
        <label for="sourceUrl">URL Sumber Jurnal (DOI / Link External)</label>
        <input type="url" id="sourceUrl" bind:value={formData.sourceUrl} class="form-control" placeholder="https://doi.org/..." />
      </div>

      <div style="grid-column: 1 / -1; display: flex; justify-content: flex-end;">
        <button type="submit" class="btn btn-primary" disabled={isSaving}>
          {isSaving ? 'Menyimpan...' : 'Simpan Artikel'}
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
          <th>Tahun</th>
          <th>Judul & Penulis</th>
          <th>Jurnal</th>
          <th>Status</th>
          <th class="text-right">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {#each articles as item}
          <tr>
            <td>{item.publicationYear}</td>
            <td>
              <div class="font-bold">{item.title.length > 50 ? item.title.substring(0, 50) + '...' : item.title}</div>
              <div class="text-xs text-neutral-500 mt-1">{item.authorsNames}</div>
            </td>
            <td>
              <div>{item.journalName}</div>
              <div class="text-xs text-primary">{item.articleType}</div>
            </td>
            <td>
              {#if item.status === 'published'}
                <span class="badge badge-success">Diterbitkan</span>
              {:else if item.status === 'pending_review'}
                <span class="badge badge-warning">Review</span>
              {:else if item.status === 'draft'}
                <span class="badge badge-secondary">Draft</span>
              {:else}
                <span class="badge badge-danger">Ditolak</span>
              {/if}
            </td>
            <td class="text-right action-cell">
              <button class="btn-icon text-primary" onclick={() => editArticle(item)} title="Edit">✏️</button>
              <button class="btn-icon text-danger" onclick={() => removeArticle(item.id)} title="Hapus">🗑️</button>
            </td>
          </tr>
        {:else}
          <tr>
            <td colspan="5" class="text-center py-8 text-neutral-500">
              Belum ada artikel ilmiah yang diunggah.
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

<style>
  .dashboard-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-8); }
  .dashboard-header h2 { font-size: var(--font-size-2xl); font-weight: 800; color: var(--neutral-900); margin-bottom: var(--space-2); }
  .dashboard-header p { color: var(--neutral-500); }

  .gap-6 { gap: var(--space-6); }
  .p-6 { padding: var(--space-6); }
  .p-0 { padding: 0; }
  .mb-4 { margin-bottom: var(--space-4); }
  .mb-6 { margin-bottom: var(--space-6); }
  .mb-8 { margin-bottom: var(--space-8); }
  .mt-1 { margin-top: 4px; }
  .py-8 { padding-top: var(--space-8); padding-bottom: var(--space-8); }
  .text-center { text-align: center; }
  .text-right { text-align: right; }
  .font-bold { font-weight: 700; color: var(--neutral-900); }
  .text-xs { font-size: 0.75rem; }
  .text-neutral-500 { color: var(--neutral-500); }
  .text-primary { color: var(--primary-600); }
  
  .section-title { font-size: var(--font-size-lg); font-weight: 700; color: var(--neutral-900); }
  .flex-between { display: flex; justify-content: space-between; align-items: center; }
  .form-card { border-top: 4px solid var(--primary-500); }

  .form-group label {
    display: block; font-size: var(--font-size-sm); font-weight: 600; color: var(--neutral-700); margin-bottom: var(--space-2);
  }
  .form-control {
    width: 100%; padding: var(--space-3); border: 1px solid var(--neutral-300); border-radius: var(--radius-md); font-family: inherit; font-size: var(--font-size-sm); transition: all var(--transition-fast);
  }
  .form-control:focus { outline: none; border-color: var(--primary-500); box-shadow: 0 0 0 3px var(--primary-100); }

  /* Table */
  .table-responsive { width: 100%; overflow-x: auto; }
  .data-table { width: 100%; border-collapse: collapse; text-align: left; }
  .data-table th, .data-table td { padding: var(--space-4) var(--space-6); border-bottom: 1px solid var(--neutral-200); font-size: var(--font-size-sm); vertical-align: top; }
  .data-table th { background: var(--neutral-50); font-weight: 600; color: var(--neutral-500); text-transform: uppercase; letter-spacing: 0.05em; font-size: var(--font-size-xs); }
  .data-table tbody tr:hover { background: var(--surface-accent); }

  .btn-icon { background: transparent; border: none; cursor: pointer; font-size: 1.1rem; padding: var(--space-2); border-radius: var(--radius-sm); transition: background var(--transition-fast); }
  .btn-icon:hover { background: rgba(0,0,0,0.05); }
  .text-danger { color: #ef4444; }

  /* Badges */
  .badge { padding: 4px 8px; border-radius: var(--radius-sm); font-weight: 600; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.05em; }
  .badge-success { background: #dcfce7; color: #166534; }
  .badge-warning { background: #fef08a; color: #854d0e; }
  .badge-secondary { background: var(--neutral-200); color: var(--neutral-700); }
  .badge-danger { background: #fee2e2; color: #991b1b; }

  /* Top level success badge */
  div.badge-success { padding: var(--space-3) var(--space-4); border-radius: var(--radius-md); font-size: var(--font-size-sm); display: inline-block; }

  .fade-in { animation: fadeIn 0.3s ease-in-out; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
</style>
