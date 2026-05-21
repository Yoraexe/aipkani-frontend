<script lang="ts">
  import { api } from '$lib/api';
  
  let { data } = $props();
  let usersList = $state(data.users || []);
  
  let isSaving = $state(false);
  let successMsg = $state('');
  let errorMsg = $state('');
  
  // Form state
  let showForm = $state(false);
  
  let formData = $state({
    name: '',
    email: '',
    password: '',
    role: 'admin'
  });

  function resetForm() {
    formData = {
      name: '',
      email: '',
      password: '',
      role: 'admin'
    };
    showForm = false;
    errorMsg = '';
  }

  async function handleSubmit(e: Event) {
    e.preventDefault();
    isSaving = true;
    errorMsg = '';
    
    try {
      const res = await api.createUser(formData);
      usersList = [res.data, ...usersList];
      successMsg = 'Akun pengguna baru berhasil dibuat!';
      
      resetForm();
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      errorMsg = 'Gagal membuat pengguna: ' + e.message;
    } finally {
      isSaving = false;
    }
  }

  async function removeUser(id: string) {
    if (!confirm('Apakah Anda yakin ingin menghapus akun pengguna ini secara permanen?')) return;
    
    try {
      await api.deleteUser(id);
      usersList = usersList.filter((i: any) => i.id !== id);
      successMsg = 'Akun pengguna berhasil dihapus!';
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menghapus pengguna: ' + e.message);
    }
  }

  function getRoleBadgeColor(role: string) {
    switch(role) {
      case 'superadmin': return 'bg-purple-100 text-purple-800';
      case 'admin': return 'bg-blue-100 text-blue-800';
      case 'researcher': return 'bg-green-100 text-green-800';
      case 'reviewer': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }
</script>

<svelte:head>
  <title>Kelola Pengguna — AIPKANI Admin</title>
</svelte:head>

<div class="dashboard-header">
  <div>
    <h2>👥 Manajemen Pengguna</h2>
    <p>Kelola akun administrator, peneliti, dan reviewer di sistem AIPKANI.</p>
  </div>
  <button class="btn btn-primary" onclick={() => { resetForm(); showForm = true; }}>+ Tambah Pengguna</button>
</div>

{#if successMsg}
  <div class="badge badge-success fade-in mb-6">{successMsg}</div>
{/if}

{#if errorMsg}
  <div class="badge badge-error fade-in mb-6">{errorMsg}</div>
{/if}

{#if showForm}
  <div class="card p-6 mb-8 form-card fade-in">
    <div class="flex-between mb-4">
      <h3 class="section-title">Buat Akun Pengguna Baru</h3>
      <button class="btn btn-secondary btn-sm" onclick={resetForm}>Tutup</button>
    </div>
    
    <form onsubmit={handleSubmit} class="admin-form">
      <div class="form-group">
        <label for="name">Nama Lengkap</label>
        <input type="text" id="name" bind:value={formData.name} class="form-control" placeholder="John Doe" required />
      </div>
      
      <div class="form-group">
        <label for="email">Alamat Email</label>
        <input type="email" id="email" bind:value={formData.email} class="form-control" placeholder="john@example.com" required />
      </div>

      <div class="form-group">
        <label for="password">Kata Sandi</label>
        <input type="password" id="password" bind:value={formData.password} class="form-control" placeholder="Minimal 8 karakter" required minlength="8" />
        <small class="text-neutral-500">Kata sandi harus terdiri dari minimal 8 karakter.</small>
      </div>

      <div class="form-group">
        <label for="role">Hak Akses (Role)</label>
        <select id="role" bind:value={formData.role} class="form-control" required>
          <option value="admin">Admin DPP</option>
          <option value="researcher">Researcher (Peneliti)</option>
          <option value="reviewer">Reviewer (Peninjau Artikel)</option>
        </select>
        <small class="text-neutral-500">Superadmin tidak dapat dibuat melalui formulir ini.</small>
      </div>

      <div style="display: flex; justify-content: flex-end; margin-top: var(--space-6);">
        <button type="submit" class="btn btn-primary" disabled={isSaving}>
          {isSaving ? 'Menyimpan...' : 'Buat Akun'}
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
          <th>Nama</th>
          <th>Email</th>
          <th>Role</th>
          <th>Tanggal Terdaftar</th>
          <th class="text-right">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {#each usersList as user}
          <tr>
            <td class="font-bold">{user.name}</td>
            <td>{user.email}</td>
            <td>
              <span class="role-badge {getRoleBadgeColor(user.role)}">
                {user.role}
              </span>
            </td>
            <td class="whitespace-nowrap">{new Date(user.createdAt).toLocaleDateString('id-ID')}</td>
            <td class="text-right action-cell">
              {#if user.role !== 'superadmin'}
                <button class="btn-icon text-danger" onclick={() => removeUser(user.id)} title="Hapus Akun">🗑️</button>
              {:else}
                <span class="text-neutral-400 text-xs">-</span>
              {/if}
            </td>
          </tr>
        {:else}
          <tr>
            <td colspan="5" class="text-center py-8 text-neutral-500">
              Belum ada data pengguna yang terdaftar.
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
  .whitespace-nowrap { white-space: nowrap; }
  .text-xs { font-size: 0.75rem; }
  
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
  
  .badge-error {
    background: #fee2e2;
    color: #991b1b;
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius-md);
    font-weight: 600;
    font-size: var(--font-size-sm);
    display: inline-block;
  }

  .role-badge {
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    display: inline-block;
  }
  
  .bg-purple-100 { background-color: #f3e8ff; }
  .text-purple-800 { color: #6b21a8; }
  
  .bg-blue-100 { background-color: #dbeafe; }
  .text-blue-800 { color: #1e40af; }
  
  .bg-green-100 { background-color: #dcfce7; }
  .text-green-800 { color: #166534; }
  
  .bg-yellow-100 { background-color: #fef9c3; }
  .text-yellow-800 { color: #854d0e; }
  
  .bg-gray-100 { background-color: #f3f4f6; }
  .text-gray-800 { color: #1f2937; }

  .fade-in {
    animation: fadeIn 0.3s ease-in-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
</style>
