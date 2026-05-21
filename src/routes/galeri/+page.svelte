<script lang="ts">
  let { data } = $props();
</script>

<svelte:head>
  <title>Galeri Kegiatan — AIPKANI</title>
  <meta name="description" content="Dokumentasi foto dan video resmi dari kegiatan AIPKANI seluruh Indonesia." />
</svelte:head>

<section class="page-hero">
  <div class="hero-bg">
    <div class="glow-orb orb-1"></div>
    <div class="glow-orb orb-2"></div>
  </div>
  <div class="container relative z-10 text-center">
    <span class="badge badge-accent mb-4 fade-in-up">Dokumentasi</span>
    <h1 class="page-title fade-in-up stagger-1">Galeri Kegiatan</h1>
    <p class="page-subtitle fade-in-up stagger-2 mx-auto">Potret momen-momen bersejarah, acara seremonial, dan pelatihan kompetensi jaringan AIPKANI.</p>
  </div>
</section>

<section class="section">
  <div class="container max-w-6xl mx-auto">
    <div class="album-grid">
      {#each data.albums as album, i}
        <a href="/galeri/{album.id}" class="card album-card fade-in-up" style="animation-delay: {i * 0.08}s;">
          <div class="album-thumb-wrapper">
            <div class="album-thumb" style="background-image: url('https://placehold.co/600x400/1e3a8a/FFF?text=AIPKANI+Gallery');"></div>
            <div class="album-overlay">
              <span class="overlay-btn">Buka Album →</span>
            </div>
            <div class="photo-count-badge">
              <span class="mr-1">📷</span> 12 Foto
            </div>
          </div>
          
          <div class="album-info">
            <h3 class="album-title">{album.title}</h3>
            <p class="album-desc">{album.description || 'Kumpulan dokumentasi kegiatan resmi AIPKANI.'}</p>
            <div class="album-footer">
              <span class="album-date">{new Date(album.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
          </div>
        </a>
      {:else}
        <div class="card empty-state fade-in-up">
          <div class="py-12 text-center">
            <span class="text-5xl mb-4 block">🖼️</span>
            <h3 class="text-xl font-bold text-neutral-900 mb-2">Galeri Kosong</h3>
            <p class="text-neutral-500">Belum ada album foto atau dokumentasi yang dipublikasikan saat ini.</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  /* Utilities */
  .relative { position: relative; }
  .z-10 { z-index: 10; }
  .text-center { text-align: center; }
  .mb-2 { margin-bottom: var(--space-2); }
  .mb-4 { margin-bottom: var(--space-4); }
  .mr-1 { margin-right: var(--space-1); }
  .mx-auto { margin-left: auto; margin-right: auto; }
  .max-w-6xl { max-width: 72rem; }
  .text-xl { font-size: var(--font-size-xl); }
  .text-5xl { font-size: 3rem; }
  .font-bold { font-weight: 700; }
  .text-neutral-500 { color: var(--neutral-500); }
  .text-neutral-900 { color: var(--neutral-900); }
  .block { display: block; }
  .py-12 { padding-top: var(--space-12); padding-bottom: var(--space-12); }

  /* Hero Section */
  .page-title {
    font-size: clamp(2rem, 4vw, var(--font-size-4xl));
    font-weight: 800;
    color: var(--primary-900);
    margin-bottom: var(--space-3);
    letter-spacing: -0.02em;
  }

  .page-subtitle {
    font-size: var(--font-size-lg);
    color: var(--neutral-600);
    max-width: 600px;
    line-height: 1.6;
  }

  /* Album Grid */
  .album-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-8);
  }

  .album-card {
    display: block;
    padding: 0;
    text-decoration: none;
    transition: all var(--transition-base);
  }

  .album-card:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-xl);
  }

  .album-thumb-wrapper {
    position: relative;
    width: 100%;
    padding-top: 65%; /* approx 3:2 ratio */
    overflow: hidden;
    border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
  }

  .album-thumb {
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-size: cover;
    background-position: center;
    background-color: var(--primary-100);
    transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .album-card:hover .album-thumb {
    transform: scale(1.08);
  }

  .album-overlay {
    position: absolute;
    inset: 0;
    background: rgba(15, 23, 42, 0.5); /* Slate 900 with opacity */
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    backdrop-filter: blur(2px);
    transition: all var(--transition-base);
  }

  .album-card:hover .album-overlay { opacity: 1; }

  .overlay-btn {
    background: rgba(255, 255, 255, 0.2);
    color: white;
    padding: var(--space-2) var(--space-5);
    border-radius: var(--radius-full);
    border: 1px solid rgba(255, 255, 255, 0.6);
    font-weight: 700;
    font-size: var(--font-size-sm);
    transform: translateY(10px);
    transition: all var(--transition-base);
  }

  .album-card:hover .overlay-btn {
    transform: translateY(0);
    background: rgba(255, 255, 255, 0.3);
  }

  .photo-count-badge {
    position: absolute;
    bottom: var(--space-4);
    right: var(--space-4);
    background: rgba(255, 255, 255, 0.9);
    padding: var(--space-1) var(--space-3);
    border-radius: var(--radius-full);
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--neutral-800);
    box-shadow: var(--shadow-sm);
    display: flex;
    align-items: center;
  }

  .album-info { padding: var(--space-6); }

  .album-title {
    font-size: var(--font-size-lg);
    font-weight: 800;
    color: var(--neutral-900);
    margin-bottom: var(--space-2);
    transition: color var(--transition-fast);
  }

  .album-card:hover .album-title { color: var(--primary-600); }

  .album-desc {
    font-size: var(--font-size-sm);
    color: var(--neutral-500);
    line-height: 1.6;
    margin-bottom: var(--space-4);
  }

  .album-footer {
    border-top: 1px solid var(--neutral-100);
    padding-top: var(--space-3);
  }

  .album-date {
    font-size: var(--font-size-xs);
    font-weight: 600;
    color: var(--neutral-400);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .empty-state { grid-column: 1 / -1; }

  @media (max-width: 1024px) {
    .album-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 640px) {
    .album-grid { grid-template-columns: 1fr; }
    .album-info { padding: var(--space-5); }
  }
</style>
