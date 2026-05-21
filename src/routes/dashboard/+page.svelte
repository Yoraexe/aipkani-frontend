<script lang="ts">
  let { data } = $props();
  let stats = $state(data.stats);
</script>

<svelte:head>
  <title>Dashboard Utama — Panel Kontrol AIPKANI</title>
</svelte:head>

<div class="dashboard-home fade-in-up">
  <div class="card welcome-banner border-l-primary">
    <div class="welcome-content">
      <span class="badge badge-primary mb-3">Sistem Terintegrasi</span>
      <h1 class="welcome-title">
        Selamat Datang di <span class="text-gradient">Panel Kontrol AIPKANI</span>
      </h1>
      <p class="welcome-desc">Kelola seluruh portal media, pangkalan data institusi, dan repositori publikasi ilmiah tingkat nasional dari satu tempat.</p>
    </div>
    <div class="welcome-illustration">
      <span class="text-6xl opacity-20">⚙️</span>
    </div>
  </div>

  <div class="stats-grid mt-8">
    <!-- Box 1: Berita -->
    <div class="card stat-box fade-in-up stagger-1 hover-lift">
      <div class="stat-header">
        <div class="stat-icon-wrapper bg-blue-50">
          <span class="stat-icon">📰</span>
        </div>
        <a href="/dashboard/news" class="stat-link">Kelola Data →</a>
      </div>
      <div class="stat-body">
        <h3 class="stat-title">Berita Publikasi</h3>
        <p class="stat-number">{stats.news}</p>
      </div>
    </div>
    
    <!-- Box 2: Artikel -->
    <div class="card stat-box fade-in-up stagger-2 hover-lift">
      <div class="stat-header">
        <div class="stat-icon-wrapper bg-green-50">
          <span class="stat-icon">📚</span>
        </div>
        <a href="/dashboard/articles" class="stat-link">Kelola Data →</a>
      </div>
      <div class="stat-body">
        <h3 class="stat-title">Artikel Ilmiah</h3>
        <p class="stat-number">{stats.articles}</p>
      </div>
    </div>
    
    <!-- Box 3: Institusi -->
    <div class="card stat-box fade-in-up stagger-3 hover-lift">
      <div class="stat-header">
        <div class="stat-icon-wrapper bg-purple-50">
          <span class="stat-icon">🏫</span>
        </div>
        <a href="/dashboard/institutions" class="stat-link">Kelola Data →</a>
      </div>
      <div class="stat-body">
        <h3 class="stat-title">Institusi Terdaftar</h3>
        <p class="stat-number">{stats.institutions}</p>
      </div>
    </div>
    
    <!-- Box 4: Total Mahasiswa -->
    <div class="card stat-box fade-in-up stagger-4 hover-lift">
      <div class="stat-header">
        <div class="stat-icon-wrapper bg-purple-50" style="background-color: #fce7f3; color: #db2777;">
          <span class="stat-icon">🎓</span>
        </div>
        <span class="stat-link" style="opacity: 0.5;">Statistik</span>
      </div>
      <div class="stat-body">
        <h3 class="stat-title">Total Mahasiswa</h3>
        <p class="stat-number">{(stats?.students ?? 0).toLocaleString('id-ID')}</p>
      </div>
    </div>

    <!-- Box 5: Dokumen Resmi -->
    <div class="card stat-box fade-in-up stagger-4 hover-lift">
      <div class="stat-header">
        <div class="stat-icon-wrapper bg-orange-50">
          <span class="stat-icon">📁</span>
        </div>
        <a href="/dashboard/documents" class="stat-link">Kelola Data →</a>
      </div>
      <div class="stat-body">
        <h3 class="stat-title">Dokumen Resmi</h3>
        <p class="stat-number">{stats.documents}</p>
      </div>
    </div>

    <!-- Box 6: Album Galeri -->
    <div class="card stat-box fade-in-up stagger-4 hover-lift">
      <div class="stat-header">
        <div class="stat-icon-wrapper bg-orange-50" style="background-color: #fef3c7; color: #d97706;">
          <span class="stat-icon">🖼️</span>
        </div>
        <a href="/dashboard/gallery" class="stat-link">Kelola Data →</a>
      </div>
      <div class="stat-body">
        <h3 class="stat-title">Album Galeri</h3>
        <p class="stat-number">{stats.albums}</p>
      </div>
    </div>
  </div>

  <div class="card quick-actions fade-in-up stagger-5 mt-8">
    <div class="actions-header">
      <h2 class="section-heading">Aksi Manajemen Cepat</h2>
      <p class="text-sm text-neutral-500">Akses pintas untuk operasi administratif rutin.</p>
    </div>
    <div class="action-buttons">
      <a href="/dashboard/news" class="btn btn-primary shadow-hover" style="text-decoration: none;">
        <span class="mr-2">➕</span> Tambah Berita
      </a>
      <a href="/dashboard/institutions" class="btn btn-secondary shadow-hover" style="text-decoration: none;">
        <span class="mr-2">➕</span> Registrasi Institusi
      </a>
      <a href="/dashboard/documents" class="btn btn-secondary shadow-hover" style="text-decoration: none;">
        <span class="mr-2">📤</span> Unggah Dokumen
      </a>
    </div>
  </div>
</div>

<style>
  /* Utilities */
  .mb-3 { margin-bottom: var(--space-3); }
  .mt-8 { margin-top: var(--space-8); }
  .mr-2 { margin-right: var(--space-2); }
  .text-6xl { font-size: 4rem; }
  .opacity-20 { opacity: 0.2; }
  .text-sm { font-size: var(--font-size-sm); }
  .text-neutral-500 { color: var(--neutral-500); }

  .hover-lift { transition: transform var(--transition-base), box-shadow var(--transition-base); }
  .hover-lift:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
  
  .shadow-hover { transition: all var(--transition-fast); }
  .shadow-hover:hover { box-shadow: var(--shadow-md); transform: translateY(-1px); }

  /* Banner */
  .welcome-banner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--space-10) var(--space-8);
    background: linear-gradient(135deg, #ffffff 0%, var(--primary-50) 100%);
    border: none;
    box-shadow: var(--shadow-sm);
    position: relative;
    overflow: hidden;
  }

  .border-l-primary {
    border-left: 6px solid var(--primary-600);
  }

  .welcome-title {
    font-size: var(--font-size-3xl);
    font-weight: 800;
    color: var(--neutral-900);
    margin-bottom: var(--space-3);
    letter-spacing: -0.01em;
  }

  .welcome-desc {
    color: var(--neutral-600);
    font-size: var(--font-size-base);
    max-width: 600px;
    line-height: 1.6;
  }

  .welcome-illustration {
    position: absolute;
    right: -20px;
    bottom: -30px;
    transform: rotate(-15deg);
  }

  /* Stats Grid */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-6);
  }

  .stat-box {
    padding: var(--space-6);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .stat-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: var(--space-5);
  }

  .stat-icon-wrapper {
    width: 48px;
    height: 48px;
    border-radius: var(--radius-lg);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .bg-blue-50 { background-color: #eff6ff; color: #2563eb; }
  .bg-green-50 { background-color: #ecfdf5; color: #059669; }
  .bg-purple-50 { background-color: #f5f3ff; color: #7c3aed; }
  .bg-orange-50 { background-color: #fff7ed; color: #ea580c; }

  .stat-icon { font-size: 1.5rem; }

  .stat-link {
    font-size: var(--font-size-xs);
    font-weight: 700;
    color: var(--neutral-400);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    transition: color var(--transition-fast);
  }

  .stat-link:hover { color: var(--primary-600); }

  .stat-title {
    font-size: var(--font-size-sm);
    font-weight: 600;
    color: var(--neutral-600);
    margin-bottom: var(--space-1);
  }

  .stat-number {
    font-size: var(--font-size-3xl);
    font-weight: 800;
    color: var(--neutral-900);
    line-height: 1;
  }

  /* Quick Actions */
  .quick-actions {
    padding: var(--space-8);
  }

  .actions-header {
    margin-bottom: var(--space-6);
    padding-bottom: var(--space-4);
    border-bottom: 1px solid var(--neutral-100);
  }

  .section-heading {
    font-size: var(--font-size-lg);
    font-weight: 800;
    color: var(--neutral-900);
    margin-bottom: var(--space-1);
  }

  .action-buttons {
    display: flex;
    gap: var(--space-4);
    flex-wrap: wrap;
  }

  @media (max-width: 1200px) {
    .stats-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 768px) {
    .welcome-banner { flex-direction: column; text-align: center; }
    .welcome-illustration { display: none; }
    .border-l-primary { border-left: none; border-top: 6px solid var(--primary-600); }
    .action-buttons { flex-direction: column; }
    .action-buttons .btn { width: 100%; justify-content: center; }
  }

  @media (max-width: 480px) {
    .stats-grid { grid-template-columns: 1fr; }
  }
</style>
