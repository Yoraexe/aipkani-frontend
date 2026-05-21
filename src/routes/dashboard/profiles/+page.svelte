<script lang="ts">
  import { api } from '$lib/api';
  
  let { data } = $props();
  
  let contacts = $state({
    email: data.contacts?.email || '',
    phoneNumber: data.contacts?.phoneNumber || '',
    address: data.contacts?.address || ''
  });
  
  let profiles = $state(data.profiles || []);
  
  let isSavingContacts = $state(false);
  let isSavingProfiles = $state(false);
  let successMsg = $state('');
  
  async function saveContacts(e: Event) {
    e.preventDefault();
    isSavingContacts = true;
    try {
      await api.updateContacts(contacts);
      successMsg = 'Kontak & Alamat Sekretariat berhasil diperbarui!';
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menyimpan kontak: ' + e.message);
    } finally {
      isSavingContacts = false;
    }
  }

  async function saveProfile(profile: any) {
    isSavingProfiles = true;
    try {
      if (profile.id) {
        await api.updateProfile(profile.id, { title: profile.title, content: profile.content });
      } else {
        const res = await api.createProfile({ title: profile.title, content: profile.content });
        profile.id = res.data.id;
      }
      successMsg = `Profil "${profile.title}" berhasil diperbarui!`;
      setTimeout(() => successMsg = '', 3000);
    } catch (e: any) {
      alert('Gagal menyimpan profil: ' + e.message);
    } finally {
      isSavingProfiles = false;
    }
  }

  function addProfile() {
    profiles = [...profiles, { title: 'Seksi Baru (Misal: Sejarah)', content: 'Isi profil di sini...' }];
  }
</script>

<svelte:head>
  <title>Kelola Profil Organisasi — AIPKANI Admin</title>
</svelte:head>

<div class="dashboard-header">
  <div>
    <h2>🏢 Profil Organisasi & Kontak</h2>
    <p>Atur teks visi, misi, tentang asosiasi, serta kontak publik.</p>
  </div>
  {#if successMsg}
    <div class="badge badge-success fade-in">{successMsg}</div>
  {/if}
</div>

<div class="grid grid-2 gap-8">
  <!-- Kolom Kontak -->
  <div class="card p-6">
    <h3 class="section-title mb-4">Informasi Kontak & Sekretariat</h3>
    <form onsubmit={saveContacts} class="admin-form">
      <div class="form-group">
        <label for="email">Email Resmi</label>
        <input type="email" id="email" bind:value={contacts.email} class="form-control" placeholder="sekretariat@aipkani.id" required />
      </div>
      <div class="form-group">
        <label for="phone">Hotline / Telepon</label>
        <input type="text" id="phone" bind:value={contacts.phoneNumber} class="form-control" placeholder="(021) 1234-5678" required />
      </div>
      <div class="form-group">
        <label for="address">Alamat Lengkap</label>
        <textarea id="address" bind:value={contacts.address} class="form-control" rows="4" placeholder="Gedung Pusat..." required></textarea>
      </div>
      <button type="submit" class="btn btn-primary" disabled={isSavingContacts}>
        {isSavingContacts ? 'Menyimpan...' : 'Simpan Kontak'}
      </button>
    </form>
  </div>

  <!-- Kolom Profil (Visi, Misi, dll) -->
  <div class="card p-6">
    <div class="flex-between mb-4">
      <h3 class="section-title">Bagian Profil</h3>
      <button class="btn btn-secondary btn-sm" onclick={addProfile}>+ Tambah Bagian</button>
    </div>
    
    <div class="profiles-list">
      {#each profiles as profile, i}
        <div class="profile-editor mb-6">
          <div class="form-group">
            <label>Judul Bagian (Contoh: Tentang AIPKANI, Visi, Misi)</label>
            <input type="text" bind:value={profile.title} class="form-control" />
          </div>
          <div class="form-group">
            <label>Isi Konten (Gunakan baris baru untuk membuat list pada Misi)</label>
            <textarea bind:value={profile.content} class="form-control" rows="5"></textarea>
          </div>
          <button class="btn btn-primary btn-sm" onclick={() => saveProfile(profile)} disabled={isSavingProfiles}>
            Simpan Bagian Ini
          </button>
        </div>
        {#if i < profiles.length - 1}
          <hr class="divider" />
        {/if}
      {:else}
        <p class="text-neutral-500">Belum ada data profil. Klik "Tambah Bagian" untuk memulai.</p>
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
  .mb-6 { margin-bottom: var(--space-6); }
  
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

  .divider {
    border: 0;
    border-top: 1px dashed var(--neutral-300);
    margin: var(--space-6) 0;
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
