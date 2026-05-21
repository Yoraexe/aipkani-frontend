<script lang="ts">
  import { api } from '$lib/api';
  
  let { data } = $props();
  let structures = $state(data.structures || []);
  
  let isSaving = $state(false);
  let successMsg = $state('');
  
  let newMember = $state({
    name: '',
    position: '',
    orderIndex: 0
  });

  async function addMember(e: Event) {
    e.preventDefault();
    isSaving = true;
    try {
      const res = await api.createStructure(newMember);
      structures = [...structures, res.data];
      // Reset form
      newMember = { name: '', position: '', orderIndex: structures.length };
      
      successMsg = 'Anggota DPP berhasil ditambahkan!';
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menambahkan anggota: ' + e.message);
    } finally {
      isSaving = false;
    }
  }

  async function removeMember(id: string, index: number) {
    if (!confirm('Apakah Anda yakin ingin menghapus anggota ini?')) return;
    
    try {
      await api.deleteStructure(id);
      structures = structures.filter((_, i) => i !== index);
      
      successMsg = 'Anggota DPP berhasil dihapus!';
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menghapus anggota: ' + e.message);
    }
  }
</script>

<svelte:head>
  <title>Struktur DPP — AIPKANI Admin</title>
</svelte:head>

<div class="dashboard-header">
  <div>
    <h2>👥 Struktur DPP AIPKANI</h2>
    <p>Manajemen susunan anggota Dewan Pengurus Pusat (DPP).</p>
  </div>
  {#if successMsg}
    <div class="badge badge-success fade-in">{successMsg}</div>
  {/if}
</div>

<div class="grid grid-2 gap-8">
  <!-- Form Tambah Anggota -->
  <div class="card p-6">
    <h3 class="section-title mb-4">Tambah Anggota Baru</h3>
    <form onsubmit={addMember} class="admin-form">
      <div class="form-group">
        <label for="name">Nama Lengkap & Gelar</label>
        <input type="text" id="name" bind:value={newMember.name} class="form-control" placeholder="Dr. Budi Santoso, Sp.An" required />
      </div>
      <div class="form-group">
        <label for="position">Jabatan / Posisi</label>
        <input type="text" id="position" bind:value={newMember.position} class="form-control" placeholder="Ketua Divisi Pendidikan" required />
      </div>
      <div class="form-group">
        <label for="orderIndex">Nomor Urut Tampil</label>
        <input type="number" id="orderIndex" bind:value={newMember.orderIndex} class="form-control" min="0" required />
        <small class="text-neutral-500 mt-1 d-block">Makin kecil angkanya, makin di atas posisinya.</small>
      </div>
      <button type="submit" class="btn btn-primary mt-4" disabled={isSaving}>
        {isSaving ? 'Menyimpan...' : '+ Tambahkan ke Struktur'}
      </button>
    </form>
  </div>

  <!-- Daftar Anggota Saat Ini -->
  <div class="card p-6">
    <h3 class="section-title mb-4">Daftar Anggota Saat Ini</h3>
    
    <div class="structure-list">
      {#each structures as structure, i}
        <div class="member-item flex-between mb-4">
          <div class="member-info">
            <span class="member-order">#{structure.orderIndex}</span>
            <div>
              <h4 class="member-name">{structure.name}</h4>
              <p class="member-position">{structure.position}</p>
            </div>
          </div>
          <button class="btn btn-danger btn-sm" onclick={() => removeMember(structure.id, i)}>Hapus</button>
        </div>
      {:else}
        <p class="text-neutral-500 text-center py-4">Belum ada anggota struktur yang ditambahkan.</p>
      {/each}
    </div>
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

  .dashboard-header p {
    color: var(--neutral-500);
  }

  .gap-8 { gap: var(--space-8); }
  .p-6 { padding: var(--space-6); }
  .mb-4 { margin-bottom: var(--space-4); }
  .mt-1 { margin-top: var(--space-1); }
  .mt-4 { margin-top: var(--space-4); }
  .py-4 { padding-top: var(--space-4); padding-bottom: var(--space-4); }
  .text-center { text-align: center; }
  .d-block { display: block; }
  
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

  .admin-form .form-group {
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

  .btn-sm {
    padding: var(--space-2) var(--space-4);
    font-size: var(--font-size-sm);
  }
  
  .btn-danger {
    background: #ef4444;
    color: white;
    border: none;
  }
  
  .btn-danger:hover {
    background: #dc2626;
  }

  .member-item {
    padding: var(--space-3);
    background: var(--neutral-50);
    border: 1px solid var(--neutral-200);
    border-radius: var(--radius-md);
  }

  .member-info {
    display: flex;
    align-items: center;
    gap: var(--space-4);
  }

  .member-order {
    background: var(--neutral-200);
    color: var(--neutral-700);
    font-weight: 800;
    font-size: var(--font-size-sm);
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
  }

  .member-name {
    font-size: var(--font-size-sm);
    font-weight: 700;
    color: var(--neutral-900);
  }

  .member-position {
    font-size: var(--font-size-xs);
    color: var(--primary-600);
    font-weight: 600;
  }

  .badge-success {
    background: #dcfce7;
    color: #166534;
    padding: var(--space-2) var(--space-4);
    border-radius: var(--radius-full);
    font-weight: 600;
    font-size: var(--font-size-sm);
  }

  .fade-in {
    animation: fadeIn 0.3s ease-in-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-5px); }
    to { opacity: 1; transform: translateY(0); }
  }
</style>
