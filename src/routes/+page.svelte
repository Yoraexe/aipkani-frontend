<script lang="ts">
  let { data } = $props();
</script>

<svelte:head>
  <title>AIPKANI — Asosiasi Institusi Pendidikan Keperawatan Anestesi Indonesia</title>
</svelte:head>

<!-- Premium Hero Section -->
<section class="hero">
  <div class="hero-bg">
    <div class="glow-orb orb-1"></div>
    <div class="glow-orb orb-2"></div>
  </div>
  <div class="hero-content container">
    <h1 class="hero-title fade-in-up stagger-1">
      Asosiasi Institusi Pendidikan<br />
      <span class="text-gradient">Keperawatan Anestesi</span><br />
      Indonesia
    </h1>
    <p class="hero-desc fade-in-up stagger-2">
      Mendorong mutu pendidikan, riset, dan kompetensi profesi keperawatan anestesi di seluruh Indonesia melalui kolaborasi antar institusi pendidikan tinggi.
    </p>
    <div class="hero-actions fade-in-up stagger-3">
      <a href="/profil" class="btn btn-primary btn-lg">Pelajari Tentang Kami</a>
      <a href="/institusi" class="btn btn-secondary btn-lg">Cari Institusi</a>
    </div>
  </div>
</section>

<!-- Glassmorphism Stats Section -->
<section class="section stats-section">
  <div class="container">
    <div class="stats-grid">
      <div class="stat-card card-glass fade-in-up">
        <div class="stat-icon">🏛️</div>
        <div class="stat-number">{data.stats?.totalInstitutions || 0}</div>
        <div class="stat-label">Total Institusi</div>
      </div>
      <div class="stat-card card-glass fade-in-up stagger-1">
        <div class="stat-icon">🎓</div>
        <div class="stat-number">{data.stats?.totalStudents?.toLocaleString() || 0}</div>
        <div class="stat-label">Total Mahasiswa</div>
      </div>
      <div class="stat-card card-glass fade-in-up stagger-2">
        <div class="stat-icon">📍</div>
        <div class="stat-number">38</div>
        <div class="stat-label">Provinsi Terjangkau</div>
      </div>
      <div class="stat-card card-glass fade-in-up stagger-3">
        <div class="stat-icon">📚</div>
        <div class="stat-number">{data.totalArticles || 0}</div>
        <div class="stat-label">Publikasi Riset</div>
      </div>
    </div>
  </div>
</section>

<!-- Premium Services Grid -->
<section class="section services-section">
  <div class="container">
    <h2 class="section-title text-center">Akses Layanan Utama</h2>
    <p class="section-subtitle text-center mx-auto">Sistem informasi terintegrasi untuk seluruh kebutuhan civitas akademika dan profesi anestesiologi nasional.</p>
    
    <div class="grid grid-4 shortcut-grid mt-12">
      <a href="/profil" class="card shortcut-card fade-in-up">
        <div class="shortcut-icon-wrapper">👥</div>
        <h3>Profil Organisasi</h3>
        <p>Visi, misi, struktur kepengurusan tingkat pusat maupun daerah.</p>
      </a>
      <a href="/artikel" class="card shortcut-card fade-in-up stagger-1">
        <div class="shortcut-icon-wrapper">📖</div>
        <h3>Artikel Ilmiah</h3>
        <p>Jelajahi jurnal terakreditasi dan hasil riset mahasiswa.</p>
      </a>
      <a href="/institusi" class="card shortcut-card fade-in-up stagger-2">
        <div class="shortcut-icon-wrapper">🏫</div>
        <h3>Direktori Institusi</h3>
        <p>Cari kampus dan program studi anestesi di seluruh provinsi.</p>
      </a>
      <a href="/berkas" class="card shortcut-card fade-in-up stagger-3">
        <div class="shortcut-icon-wrapper">📁</div>
        <h3>Pusat Dokumen</h3>
        <p>Unduh SK, edaran resmi, dan pedoman pendidikan anestesi.</p>
      </a>
    </div>
  </div>
</section>

<!-- Modern News Section -->
<section class="section news-section">
  <div class="container">
    <div class="section-header-row">
      <div>
        <h2 class="section-title">Berita Terkini</h2>
        <p class="section-subtitle mb-0">Informasi dan update dari seluruh jaringan AIPKANI</p>
      </div>
      <a href="/berita" class="btn btn-secondary">Lihat Semua Berita →</a>
    </div>
    
    <div class="grid grid-3 mt-10">
      {#each data.latestNews as item, i}
        <article class="card news-card fade-in-up stagger-{i+1}">
          <div class="news-thumb" style="background-image: url({item.coverImageUrl || ''});"></div>
          <div class="card-body">
            <span class="badge badge-primary mb-3">Informasi Publik</span>
            <h3 class="news-title">{item.title}</h3>
            <p class="news-excerpt">{(item.content || '').substring(0, 100)}...</p>
            <div class="news-footer mt-4">
              <span class="text-sm text-neutral-500 font-medium">Baca selengkapnya →</span>
            </div>
          </div>
        </article>
      {:else}
        {#each Array(3) as _, i}
          <article class="card news-card fade-in-up stagger-{i+1}">
            <div class="news-thumb bg-gradient"></div>
            <div class="card-body">
              <span class="badge badge-primary mb-3">Informasi</span>
              <h3 class="news-title">Ruang Berita AIPKANI</h3>
              <p class="news-excerpt">Berita dan informasi nasional akan segera dipublikasikan di sini.</p>
            </div>
          </article>
        {/each}
      {/each}
    </div>
  </div>
</section>

<style>
  /* Hero Styles */
  .hero {
    position: relative;
    padding: var(--space-20) 0;
    min-height: 85vh;
    display: flex;
    align-items: center;
    overflow: hidden;
    background-color: var(--neutral-50);
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    z-index: 0;
    background: radial-gradient(circle at top right, rgba(37, 99, 235, 0.08), transparent 40%),
                radial-gradient(circle at bottom left, rgba(16, 185, 129, 0.05), transparent 40%);
  }

  .glow-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    z-index: -1;
  }

  .orb-1 {
    top: -10%;
    right: -5%;
    width: 600px;
    height: 600px;
    background: rgba(37, 99, 235, 0.15);
  }

  .orb-2 {
    bottom: -10%;
    left: -5%;
    width: 500px;
    height: 500px;
    background: rgba(16, 185, 129, 0.1);
  }

  .hero-content {
    position: relative;
    z-index: 1;
    max-width: 800px;
    text-align: center;
    margin: 0 auto;
  }

  .hero-badge {
    display: inline-block;
    padding: var(--space-2) var(--space-5);
    background: rgba(255, 255, 255, 0.8);
    border: 1px solid rgba(37, 99, 235, 0.2);
    box-shadow: var(--shadow-sm);
    color: var(--primary-800);
    font-size: var(--font-size-sm);
    font-weight: 700;
    border-radius: var(--radius-full);
    margin-bottom: var(--space-6);
  }

  .hero-title {
    font-size: clamp(2rem, 5vw, var(--font-size-5xl));
    line-height: 1.15;
    margin-bottom: var(--space-6);
  }

  .hero-desc {
    font-size: var(--font-size-lg);
    color: var(--neutral-600);
    line-height: 1.8;
    margin: 0 auto var(--space-10);
    max-width: 680px;
  }

  .hero-actions {
    display: flex;
    gap: var(--space-4);
    justify-content: center;
    flex-wrap: wrap;
  }

  .btn-lg {
    padding: var(--space-4) var(--space-8);
    font-size: var(--font-size-base);
  }

  /* Stats Section */
  .stats-section {
    padding-top: 0;
    margin-top: -60px; /* Overlap with hero */
    position: relative;
    z-index: 10;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: var(--space-6);
  }

  .stat-card {
    padding: var(--space-8) var(--space-6);
    text-align: center;
  }

  .stat-icon {
    font-size: 2.5rem;
    margin-bottom: var(--space-3);
  }

  .stat-number {
    font-size: var(--font-size-3xl);
    font-weight: 800;
    color: var(--primary-800);
    line-height: 1.2;
    margin-bottom: var(--space-2);
  }

  .stat-label {
    font-size: var(--font-size-sm);
    color: var(--neutral-500);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  /* Services Grid */
  .text-center { text-align: center; }
  .mx-auto { margin-left: auto; margin-right: auto; }
  .mt-12 { margin-top: var(--space-12); }
  
  .shortcut-card {
    padding: var(--space-8);
    display: block;
  }

  .shortcut-icon-wrapper {
    width: 64px;
    height: 64px;
    background: var(--primary-50);
    border-radius: var(--radius-xl);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    margin-bottom: var(--space-6);
    color: var(--primary-600);
    transition: transform var(--transition-base);
  }

  .shortcut-card:hover .shortcut-icon-wrapper {
    transform: scale(1.1) rotate(-5deg);
    background: var(--primary-100);
  }

  .shortcut-card h3 {
    font-size: var(--font-size-xl);
    font-weight: 700;
    color: var(--neutral-900);
    margin-bottom: var(--space-3);
  }

  .shortcut-card p {
    color: var(--neutral-500);
    font-size: var(--font-size-base);
  }

  /* News Section */
  .news-section {
    background-color: var(--primary-50);
    border-top: 1px solid var(--primary-100);
  }

  .section-header-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }

  .mb-0 { margin-bottom: 0 !important; }
  .mb-3 { margin-bottom: var(--space-3); }
  .mt-4 { margin-top: var(--space-4); }
  .mt-10 { margin-top: var(--space-10); }
  .text-sm { font-size: var(--font-size-sm); }
  .font-medium { font-weight: 500; }
  .text-neutral-500 { color: var(--neutral-500); }

  .news-thumb {
    height: 220px;
    background-size: cover;
    background-position: center;
    border-bottom: 1px solid var(--neutral-100);
  }

  .bg-gradient {
    background: linear-gradient(135deg, var(--primary-100), var(--primary-200));
  }

  .news-title {
    font-size: var(--font-size-lg);
    font-weight: 700;
    color: var(--neutral-900);
    margin-bottom: var(--space-3);
    line-height: 1.4;
  }

  .news-excerpt {
    color: var(--neutral-500);
  }

  .news-card:hover .text-sm {
    color: var(--primary-600);
  }

  /* Responsive Adjustments */
  @media (max-width: 1024px) {
    .stats-grid { grid-template-columns: repeat(2, 1fr); gap: var(--space-4); }
  }

  @media (max-width: 768px) {
    .hero { min-height: auto; padding: var(--space-16) 0; }
    .hero-title { font-size: var(--font-size-4xl); }
    .stats-section { margin-top: 0; }
    .section-header-row { flex-direction: column; align-items: flex-start; gap: var(--space-5); }
    .hero-actions { flex-direction: column; }
    .btn-lg { width: 100%; text-align: center; }
  }

  @media (max-width: 480px) {
    .hero-title { font-size: var(--font-size-3xl); }
    .stats-grid { grid-template-columns: 1fr; }
  }
</style>
