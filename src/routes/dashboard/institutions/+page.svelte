<script lang="ts">
  import { api } from '$lib/api';
  
  let { data } = $props();
  let institutions = $state(data.institutions || []);
  
  let isSaving = $state(false);
  let successMsg = $state('');
  
  // Form state
  let showForm = $state(false);
  let isEditing = $state(false);
  let editingId = $state<string | null>(null);
  
  let formData = $state({
    name: '',
    studyProgram: 'Keperawatan Anestesiologi',
    degreeLevel: 'D4',
    accreditation: 'B',
    studentCount: 0,
    status: 'swasta' as 'negeri' | 'swasta',
    websiteUrl: ''
  });

  function resetForm() {
    formData = {
      name: '',
      studyProgram: 'Keperawatan Anestesiologi',
      degreeLevel: 'D4',
      accreditation: 'B',
      studentCount: 0,
      status: 'swasta',
      websiteUrl: ''
    };
    isEditing = false;
    editingId = null;
    showForm = false;
  }

  function editInstitution(inst: any) {
    formData = {
      name: inst.name,
      studyProgram: inst.studyProgram,
      degreeLevel: inst.degreeLevel,
      accreditation: inst.accreditation,
      studentCount: inst.studentCount,
      status: inst.status,
      websiteUrl: inst.websiteUrl || ''
    };
    isEditing = true;
    editingId = inst.id;
    showForm = true;
  }

  async function handleSubmit(e: Event) {
    e.preventDefault();
    isSaving = true;
    try {
      if (isEditing && editingId) {
        const res = await api.updateInstitution(editingId, formData);
        institutions = institutions.map(i => i.id === editingId ? res.data : i);
        successMsg = 'Data institusi berhasil diperbarui!';
      } else {
        const res = await api.createInstitution(formData);
        institutions = [res.data, ...institutions];
        successMsg = 'Institusi baru berhasil ditambahkan!';
      }
      
      resetForm();
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menyimpan data: ' + e.message);
    } finally {
      isSaving = false;
    }
  }

  async function removeInstitution(id: string) {
    if (!confirm('Apakah Anda yakin ingin menghapus institusi ini secara permanen?')) return;
    
    try {
      await api.deleteInstitution(id);
      institutions = institutions.filter(i => i.id !== id);
      successMsg = 'Institusi berhasil dihapus!';
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menghapus institusi: ' + e.message);
    }
  }
</script>

<svelte:head>
  <title>Kelola Institusi — AIPKANI Admin</title>
</svelte:head>

<div class="dashboard-header">
  <div>
    <h2>🏫 Manajemen Institusi Pendidikan</h2>
    <p>Kelola data kampus dan prodi keperawatan anestesi di seluruh Indonesia.</p>
  </div>
  <button class="btn btn-primary" onclick={() => { resetForm(); showForm = true; }}>+ Tambah Institusi</button>
</div>

{#if successMsg}
  <div class="badge badge-success fade-in mb-6">{successMsg}</div>
{/if}

{#if showForm}
  <div class="card p-6 mb-8 form-card fade-in">
    <div class="flex-between mb-4">
      <h3 class="section-title">{isEditing ? 'Edit Institusi' : 'Tambah Institusi Baru'}</h3>
      <button class="btn btn-secondary btn-sm" onclick={resetForm}>Tutup</button>
    </div>
    
    <form onsubmit={handleSubmit} class="admin-form grid grid-2 gap-6">
      <div class="form-group">
        <label for="name">Nama Perguruan Tinggi</label>
        <input type="text" id="name" bind:value={formData.name} class="form-control" placeholder="Universitas XYZ" required />
      </div>
      
      <div class="form-group">
        <label for="studyProgram">Program Studi</label>
        <input type="text" id="studyProgram" bind:value={formData.studyProgram} class="form-control" required />
      </div>

      <div class="form-group">
        <label for="degreeLevel">Jenjang / Strata</label>
        <select id="degreeLevel" bind:value={formData.degreeLevel} class="form-control" required>
          <option value="D3">D3</option>
          <option value="D4">D4 / Sarjana Terapan</option>
          <option value="S1">S1</option>
          <option value="S2">S2</option>
        </select>
      </div>

      <div class="form-group">
        <label for="accreditation">Akreditasi</label>
        <select id="accreditation" bind:value={formData.accreditation} class="form-control" required>
          <option value="A">A / Unggul</option>
          <option value="B">B / Baik Sekali</option>
          <option value="C">C / Baik</option>
          <option value="Belum Terakreditasi">Belum Terakreditasi</option>
        </select>
      </div>

      <div class="form-group">
        <label for="status">Status Perguruan Tinggi</label>
        <select id="status" bind:value={formData.status} class="form-control" required>
          <option value="negeri">Negeri (PTN)</option>
          <option value="swasta">Swasta (PTS)</option>
        </select>
      </div>

      <div class="form-group">
        <label for="studentCount">Jumlah Mahasiswa (Estimasi)</label>
        <input type="number" id="studentCount" bind:value={formData.studentCount} class="form-control" min="0" required />
      </div>

      <div class="form-group" style="grid-column: 1 / -1;">
        <label for="websiteUrl">URL Website Resmi Kampus (Opsional)</label>
        <input type="url" id="websiteUrl" bind:value={formData.websiteUrl} class="form-control" placeholder="https://kampus.ac.id" />
      </div>

      <div style="grid-column: 1 / -1; display: flex; justify-content: flex-end;">
        <button type="submit" class="btn btn-primary" disabled={isSaving}>
          {isSaving ? 'Menyimpan...' : 'Simpan Data'}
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
          <th>Nama Institusi</th>
          <th>Program Studi</th>
          <th>Status</th>
          <th>Akreditasi</th>
          <th>Jml. Mahasiswa</th>
          <th class="text-right">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {#each institutions as inst}
          <tr>
            <td class="font-bold">{inst.name}</td>
            <td>{inst.degreeLevel} - {inst.studyProgram}</td>
            <td>
              <span class="badge {inst.status === 'negeri' ? 'badge-primary' : 'badge-secondary'}">
                {inst.status.toUpperCase()}
              </span>
            </td>
            <td><strong>{inst.accreditation}</strong></td>
            <td>{inst.studentCount}</td>
            <td class="text-right action-cell">
              <button class="btn-icon text-primary" onclick={() => editInstitution(inst)} title="Edit">✏️</button>
              <button class="btn-icon text-danger" onclick={() => removeInstitution(inst.id)} title="Hapus">🗑️</button>
            </td>
          </tr>
        {:else}
          <tr>
            <td colspan="6" class="text-center py-8 text-neutral-500">
              Belum ada data institusi pendidikan yang didaftarkan.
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
  .table-responsive {
    width: 100%;
    overflow-x: auto;
  }

  .data-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
  }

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

  .data-table tbody tr:hover {
    background: var(--surface-accent);
  }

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

  .badge-primary { background: var(--primary-100); color: var(--primary-800); }
  .badge-secondary { background: var(--neutral-200); color: var(--neutral-800); }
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
