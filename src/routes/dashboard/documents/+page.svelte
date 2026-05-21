<script lang="ts">
  import { api } from '$lib/api';
  
  let { data } = $props();
  let documents = $state(data.documents || []);
  
  let isSaving = $state(false);
  let successMsg = $state('');
  
  // Form state
  let showForm = $state(false);
  let formData = $state({
    title: '',
    pdfUrl: ''
  });

  function resetForm() {
    formData = { title: '', pdfUrl: '' };
    showForm = false;
  }

  async function handleSubmit(e: Event) {
    e.preventDefault();
    isSaving = true;
    try {
      const res = await api.createDocument(formData);
      documents = [res.data, ...documents];
      successMsg = 'Berkas resmi berhasil diunggah!';
      resetForm();
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal mengunggah berkas: ' + e.message);
    } finally {
      isSaving = false;
    }
  }

  async function removeDocument(id: string) {
    if (!confirm('Apakah Anda yakin ingin menghapus berkas ini secara permanen?')) return;
    
    try {
      await api.deleteDocument(id);
      documents = documents.filter((i:any) => i.id !== id);
      successMsg = 'Berkas berhasil dihapus!';
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menghapus berkas: ' + e.message);
    }
  }
</script>

<svelte:head>
  <title>Kelola Berkas Resmi — AIPKANI Admin</title>
</svelte:head>

<div class="dashboard-header">
  <div>
    <h2>📁 Manajemen Berkas Resmi & Dokumen</h2>
    <p>Unggah SK, pedoman, standar kompetensi, dan edaran resmi asosiasi.</p>
  </div>
  <button class="btn btn-primary" onclick={() => showForm = true}>+ Unggah Berkas Baru</button>
</div>

{#if successMsg}
  <div class="badge badge-success fade-in mb-6">{successMsg}</div>
{/if}

{#if showForm}
  <div class="card p-6 mb-8 form-card fade-in">
    <div class="flex-between mb-4">
      <h3 class="section-title">Unggah Berkas Baru</h3>
      <button class="btn btn-secondary btn-sm" onclick={resetForm}>Tutup</button>
    </div>
    
    <form onsubmit={handleSubmit} class="admin-form grid grid-2 gap-6">
      <div class="form-group" style="grid-column: 1 / -1;">
        <label for="title">Judul Berkas Resmi</label>
        <input type="text" id="title" bind:value={formData.title} class="form-control" placeholder="SK Standar Kurikulum Anestesi 2025..." required />
      </div>
      
      <div class="form-group" style="grid-column: 1 / -1;">
        <label for="pdfUrl">URL / Link File PDF</label>
        <input type="url" id="pdfUrl" bind:value={formData.pdfUrl} class="form-control" placeholder="https://drive.google.com/... / https://s3.aipkani.id/..." required />
        <small class="text-neutral-500 mt-1" style="display: block;">Pastikan link file dapat diakses publik.</small>
      </div>

      <div style="grid-column: 1 / -1; display: flex; justify-content: flex-end;">
        <button type="submit" class="btn btn-primary" disabled={isSaving}>
          {isSaving ? 'Mengunggah...' : 'Unggah Dokumen'}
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
          <th style="width: 15%;">Tgl. Unggah</th>
          <th style="width: 50%;">Judul Berkas</th>
          <th style="width: 20%;">Link Download</th>
          <th class="text-right" style="width: 15%;">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {#each documents as doc}
          <tr>
            <td class="whitespace-nowrap">{new Date(doc.createdAt).toLocaleDateString('id-ID')}</td>
            <td class="font-bold">{doc.title}</td>
            <td>
              <a href={doc.pdfUrl} target="_blank" class="text-primary btn-sm btn-secondary" style="display: inline-block; text-decoration: none;">⬇️ Buka PDF</a>
            </td>
            <td class="text-right action-cell">
              <button class="btn-icon text-danger" onclick={() => removeDocument(doc.id)} title="Hapus">🗑️</button>
            </td>
          </tr>
        {:else}
          <tr>
            <td colspan="4" class="text-center py-8 text-neutral-500">
              Belum ada berkas resmi yang diunggah.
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
  .py-8 { padding-top: var(--space-8); padding-bottom: var(--space-8); }
  .text-center { text-align: center; }
  .text-right { text-align: right; }
  .font-bold { font-weight: 700; color: var(--neutral-900); }
  .text-primary { color: var(--primary-600); }
  .whitespace-nowrap { white-space: nowrap; }
  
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

  .table-responsive { width: 100%; overflow-x: auto; }
  .data-table { width: 100%; border-collapse: collapse; text-align: left; }
  .data-table th, .data-table td { padding: var(--space-4) var(--space-6); border-bottom: 1px solid var(--neutral-200); font-size: var(--font-size-sm); vertical-align: middle; }
  .data-table th { background: var(--neutral-50); font-weight: 600; color: var(--neutral-500); text-transform: uppercase; letter-spacing: 0.05em; font-size: var(--font-size-xs); }
  .data-table tbody tr:hover { background: var(--surface-accent); }

  .btn-icon { background: transparent; border: none; cursor: pointer; font-size: 1.1rem; padding: var(--space-2); border-radius: var(--radius-sm); transition: background var(--transition-fast); }
  .btn-icon:hover { background: rgba(0,0,0,0.05); }
  .text-danger { color: #ef4444; }

  .badge-success { background: #dcfce7; color: #166534; padding: var(--space-3) var(--space-4); border-radius: var(--radius-md); font-size: var(--font-size-sm); display: inline-block; font-weight: 600; }

  .fade-in { animation: fadeIn 0.3s ease-in-out; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
</style>
