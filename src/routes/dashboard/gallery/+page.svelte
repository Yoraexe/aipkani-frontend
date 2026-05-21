<script lang="ts">
  import { api } from '$lib/api';
  
  let { data } = $props();
  let albums = $state(data.albums || []);
  
  let isSaving = $state(false);
  let successMsg = $state('');
  
  // Form state Album
  let showAlbumForm = $state(false);
  let albumFormData = $state({ title: '', description: '' });

  // Selected Album State (untuk Media)
  let selectedAlbum = $state<any>(null);
  let mediaList = $state<any[]>([]);
  let isLoadingMedia = $state(false);
  
  let showMediaForm = $state(false);
  let mediaFormData = $state({ title: '', mediaType: 'jpg' as 'jpg'|'png'|'mp4', url: '' });

  // --- ALBUM FUNCTIONS ---
  async function submitAlbum(e: Event) {
    e.preventDefault();
    isSaving = true;
    try {
      const res = await api.createAlbum(albumFormData);
      albums = [res.data, ...albums];
      successMsg = 'Album baru berhasil dibuat!';
      showAlbumForm = false;
      albumFormData = { title: '', description: '' };
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal membuat album: ' + e.message);
    } finally {
      isSaving = false;
    }
  }

  async function removeAlbum(id: string) {
    if (!confirm('Hapus album ini beserta seluruh medianya?')) return;
    try {
      await api.deleteAlbum(id);
      albums = albums.filter((i:any) => i.id !== id);
      if (selectedAlbum?.id === id) selectedAlbum = null;
      successMsg = 'Album berhasil dihapus!';
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menghapus album: ' + e.message);
    }
  }

  // --- MEDIA FUNCTIONS ---
  async function openAlbum(album: any) {
    selectedAlbum = album;
    isLoadingMedia = true;
    showMediaForm = false;
    try {
      const res = await api.getAlbumMedia(album.id);
      mediaList = res.data || [];
    } catch (e: any) {
      alert('Gagal memuat isi album.');
    } finally {
      isLoadingMedia = false;
    }
  }

  async function submitMedia(e: Event) {
    e.preventDefault();
    if (!selectedAlbum) return;
    isSaving = true;
    try {
      const res = await api.addMediaToAlbum(selectedAlbum.id, mediaFormData);
      mediaList = [res.data, ...mediaList];
      successMsg = 'Media berhasil ditambahkan ke album!';
      showMediaForm = false;
      mediaFormData = { title: '', mediaType: 'jpg', url: '' };
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menambah media: ' + e.message);
    } finally {
      isSaving = false;
    }
  }

  async function removeMedia(id: string) {
    if (!confirm('Hapus media ini dari album?')) return;
    try {
      await api.deleteMedia(id);
      mediaList = mediaList.filter(i => i.id !== id);
    } catch (e: any) {
      alert('Gagal menghapus media.');
    }
  }
</script>

<svelte:head>
  <title>Kelola Galeri — AIPKANI Admin</title>
</svelte:head>

<div class="dashboard-header">
  <div>
    <h2>🖼️ Manajemen Galeri & Dokumentasi</h2>
    <p>Kelola album foto dan video kegiatan AIPKANI.</p>
  </div>
  <button class="btn btn-primary" onclick={() => showAlbumForm = true}>+ Buat Album Baru</button>
</div>

{#if successMsg}
  <div class="badge badge-success fade-in mb-6">{successMsg}</div>
{/if}

<div class="grid grid-3 gap-8">
  <!-- Kolom Kiri: Daftar Album -->
  <div style="grid-column: span 1;">
    <div class="card p-0">
      <div class="p-4 border-bottom flex-between">
        <h3 class="section-title">Daftar Album</h3>
      </div>
      
      {#if showAlbumForm}
        <div class="p-4 bg-slate-50 border-bottom">
          <form onsubmit={submitAlbum}>
            <input type="text" bind:value={albumFormData.title} class="form-control mb-2" placeholder="Nama Album..." required />
            <textarea bind:value={albumFormData.description} class="form-control mb-2" rows="2" placeholder="Deskripsi..."></textarea>
            <div class="flex gap-2">
              <button type="submit" class="btn btn-primary btn-sm flex-1" disabled={isSaving}>Simpan</button>
              <button type="button" class="btn btn-secondary btn-sm" onclick={() => showAlbumForm = false}>Batal</button>
            </div>
          </form>
        </div>
      {/if}

      <div class="album-list">
        {#each albums as album}
          <div class="album-item {selectedAlbum?.id === album.id ? 'active' : ''}">
            <button class="album-btn" onclick={() => openAlbum(album)}>
              <span class="font-bold d-block">{album.title}</span>
              <span class="text-xs text-neutral-500">{new Date(album.createdAt).toLocaleDateString('id-ID')}</span>
            </button>
            <button class="btn-icon text-danger" onclick={() => removeAlbum(album.id)} title="Hapus Album">🗑️</button>
          </div>
        {:else}
          <div class="p-6 text-center text-neutral-500">Belum ada album.</div>
        {/each}
      </div>
    </div>
  </div>

  <!-- Kolom Kanan: Isi Album (Media) -->
  <div style="grid-column: span 2;">
    <div class="card p-6 h-full min-h-400">
      {#if !selectedAlbum}
        <div class="empty-state text-center text-neutral-500">
          <div style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;">📸</div>
          <h3>Pilih Album</h3>
          <p>Klik salah satu album di sebelah kiri untuk melihat dan mengelola isinya.</p>
        </div>
      {:else}
        <div class="flex-between mb-6">
          <div>
            <h3 class="section-title">{selectedAlbum.title}</h3>
            <p class="text-sm text-neutral-500">{selectedAlbum.description || 'Tanpa deskripsi'}</p>
          </div>
          <button class="btn btn-primary btn-sm" onclick={() => showMediaForm = !showMediaForm}>
            {showMediaForm ? 'Batal' : '+ Tambah Foto/Video'}
          </button>
        </div>

        {#if showMediaForm}
          <form onsubmit={submitMedia} class="admin-form grid grid-2 gap-4 mb-8 p-4 bg-slate-50 border-radius-md">
            <div class="form-group" style="grid-column: 1 / -1;">
              <label for="mediaTitle">Judul Media / Caption</label>
              <input type="text" id="mediaTitle" bind:value={mediaFormData.title} class="form-control" required />
            </div>
            <div class="form-group">
              <label for="mediaType">Tipe Media</label>
              <select id="mediaType" bind:value={mediaFormData.mediaType} class="form-control">
                <option value="jpg">Gambar JPG</option>
                <option value="png">Gambar PNG</option>
                <option value="mp4">Video MP4</option>
              </select>
            </div>
            <div class="form-group">
              <label for="mediaUrl">URL / Link Media</label>
              <input type="url" id="mediaUrl" bind:value={mediaFormData.url} class="form-control" placeholder="https://..." required />
            </div>
            <div style="grid-column: 1 / -1; text-align: right;">
              <button type="submit" class="btn btn-primary" disabled={isSaving}>Unggah ke Album</button>
            </div>
          </form>
        {/if}

        {#if isLoadingMedia}
          <p class="text-center py-8">Memuat media...</p>
        {:else}
          <div class="grid grid-3 gap-4">
            {#each mediaList as media}
              <div class="media-card fade-in">
                <div class="media-thumb" style="background-image: url('{media.mediaType === 'mp4' ? 'https://via.placeholder.com/300x200?text=VIDEO' : media.url}')">
                  {#if media.mediaType === 'mp4'}
                    <div class="play-icon">▶</div>
                  {/if}
                </div>
                <div class="media-info flex-between">
                  <span class="text-sm font-bold truncate" title={media.title}>{media.title}</span>
                  <button class="btn-icon text-danger p-0" onclick={() => removeMedia(media.id)}>🗑️</button>
                </div>
              </div>
            {:else}
              <div style="grid-column: 1 / -1;" class="text-center py-8 text-neutral-500">
                Album ini masih kosong.
              </div>
            {/each}
          </div>
        {/if}
      {/if}
    </div>
  </div>
</div>

<style>
  .dashboard-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-8); }
  .dashboard-header h2 { font-size: var(--font-size-2xl); font-weight: 800; color: var(--neutral-900); margin-bottom: var(--space-2); }
  .dashboard-header p { color: var(--neutral-500); }

  .grid-3 { grid-template-columns: repeat(3, 1fr); }
  .gap-8 { gap: var(--space-8); }
  .gap-4 { gap: var(--space-4); }
  .p-6 { padding: var(--space-6); }
  .p-4 { padding: var(--space-4); }
  .p-0 { padding: 0; }
  .mb-2 { margin-bottom: var(--space-2); }
  .mb-6 { margin-bottom: var(--space-6); }
  .mb-8 { margin-bottom: var(--space-8); }
  .py-8 { padding-top: var(--space-8); padding-bottom: var(--space-8); }
  .text-center { text-align: center; }
  .font-bold { font-weight: 700; color: var(--neutral-900); }
  .text-xs { font-size: 0.75rem; }
  .text-sm { font-size: 0.875rem; }
  .text-neutral-500 { color: var(--neutral-500); }
  .d-block { display: block; }
  .flex { display: flex; }
  .gap-2 { gap: 8px; }
  .flex-1 { flex: 1; }
  .h-full { height: 100%; }
  .min-h-400 { min-height: 400px; }
  .truncate { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 150px; }
  .bg-slate-50 { background: var(--neutral-50); }
  .border-bottom { border-bottom: 1px solid var(--neutral-200); }
  .border-radius-md { border-radius: var(--radius-md); }
  
  .section-title { font-size: var(--font-size-lg); font-weight: 700; color: var(--neutral-900); }
  .flex-between { display: flex; justify-content: space-between; align-items: center; }

  .form-group label { display: block; font-size: var(--font-size-sm); font-weight: 600; color: var(--neutral-700); margin-bottom: var(--space-2); }
  .form-control { width: 100%; padding: var(--space-3); border: 1px solid var(--neutral-300); border-radius: var(--radius-md); font-family: inherit; font-size: var(--font-size-sm); transition: all var(--transition-fast); }
  .form-control:focus { outline: none; border-color: var(--primary-500); box-shadow: 0 0 0 3px var(--primary-100); }

  /* Album List */
  .album-list { max-height: 500px; overflow-y: auto; }
  .album-item { display: flex; justify-content: space-between; align-items: center; padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--neutral-100); transition: background 0.2s; }
  .album-item:hover { background: var(--neutral-50); }
  .album-item.active { background: var(--primary-50); border-left: 3px solid var(--primary-600); }
  .album-btn { background: transparent; border: none; text-align: left; cursor: pointer; flex: 1; padding: 0; }

  .btn-icon { background: transparent; border: none; cursor: pointer; font-size: 1.1rem; padding: var(--space-2); border-radius: var(--radius-sm); transition: background var(--transition-fast); }
  .btn-icon:hover { background: rgba(0,0,0,0.05); }
  .text-danger { color: #ef4444; }

  /* Media Grid */
  .media-card { border: 1px solid var(--neutral-200); border-radius: var(--radius-md); overflow: hidden; background: #fff; }
  .media-thumb { height: 120px; background-size: cover; background-position: center; position: relative; }
  .media-info { padding: var(--space-2) var(--space-3); background: var(--neutral-50); border-top: 1px solid var(--neutral-200); }
  .play-icon { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 2rem; color: white; background: rgba(0,0,0,0.3); }

  .empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; }

  .badge-success { background: #dcfce7; color: #166534; padding: var(--space-3) var(--space-4); border-radius: var(--radius-md); font-size: var(--font-size-sm); display: inline-block; font-weight: 600; }

  .fade-in { animation: fadeIn 0.3s ease-in-out; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }
</style>
