<script lang="ts">
  let { data } = $props();
</script>

<svelte:head>
  <title>Pusat Dokumen & Regulasi — AIPKANI</title>
  <meta name="description" content="Pusat unduhan dokumen resmi, regulasi, dan materi organisasi AIPKANI." />
</svelte:head>

<section class="page-hero">
  <div class="hero-bg">
    <div class="glow-orb orb-1"></div>
    <div class="glow-orb orb-2"></div>
  </div>
  <div class="container relative z-10 text-center">
    <span class="badge badge-primary mb-4 fade-in-up">Repositori Resmi</span>
    <h1 class="page-title fade-in-up stagger-1">Pusat Dokumen & Regulasi</h1>
    <p class="page-subtitle fade-in-up stagger-2 mx-auto">Akses dokumen publik, Surat Keputusan (SK), standar operasional prosedur, dan pedoman pendidikan nasional.</p>
  </div>
</section>

<section class="section">
  <div class="container max-w-4xl mx-auto">
    <div class="docs-list">
      {#each data.documents as item, i}
        <div class="card doc-item fade-in-up" style="animation-delay: {i * 0.05}s;">
          <div class="doc-icon-wrapper">
            <span class="doc-icon">📄</span>
          </div>
          
          <div class="doc-info">
            <h3 class="doc-name">{item.title}</h3>
            <div class="doc-meta">
              <span class="badge badge-outline">PDF Document</span>
              <span class="meta-dot">•</span>
              <span class="meta-date">Diunggah: {new Date(item.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
          </div>
          
          <div class="doc-actions">
            <a href={item.pdfUrl} target="_blank" class="btn btn-secondary">
              <span class="mr-2">⬇️</span> Unduh Dokumen
            </a>
          </div>
        </div>
      {:else}
        <div class="card empty-state fade-in-up">
          <div class="py-12 text-center">
            <span class="text-5xl mb-4 block">🗂️</span>
            <h3 class="text-xl font-bold text-neutral-900 mb-2">Pusat Dokumen Kosong</h3>
            <p class="text-neutral-500">Belum ada dokumen publik yang tersedia untuk diunduh saat ini.</p>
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
  .mr-2 { margin-right: var(--space-2); }
  .mx-auto { margin-left: auto; margin-right: auto; }
  .max-w-4xl { max-width: 56rem; }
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

  /* Document List */
  .docs-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }

  .doc-item {
    display: flex;
    align-items: center;
    gap: var(--space-6);
    padding: var(--space-6);
    border-left: 4px solid transparent;
    transition: all var(--transition-base);
  }

  .doc-item:hover {
    border-left-color: var(--primary-600);
    transform: translateX(4px);
  }

  .doc-icon-wrapper {
    width: 64px;
    height: 64px;
    background: var(--primary-50);
    border-radius: var(--radius-lg);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .doc-icon { font-size: 2rem; }

  .doc-info {
    flex: 1;
    min-width: 0; /* Prevents text overflow issues */
  }

  .doc-name {
    font-size: var(--font-size-lg);
    font-weight: 700;
    color: var(--neutral-900);
    margin-bottom: var(--space-2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .doc-meta {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    flex-wrap: wrap;
  }

  .badge-outline {
    background: transparent;
    border: 1px solid var(--neutral-300);
    color: var(--neutral-600);
    padding: 2px 10px;
    border-radius: var(--radius-full);
    font-size: 0.7rem;
    font-weight: 700;
  }

  .meta-dot { color: var(--neutral-300); font-size: 0.8rem; }
  
  .meta-date {
    font-size: var(--font-size-sm);
    color: var(--neutral-500);
    font-weight: 500;
  }

  .doc-actions { flex-shrink: 0; }

  @media (max-width: 640px) {
    .doc-item {
      flex-direction: column;
      align-items: flex-start;
      gap: var(--space-4);
    }
    
    .doc-icon-wrapper { display: none; } /* Hide icon on small screens to save space */
    
    .doc-info { width: 100%; }
    .doc-name { white-space: normal; }
    
    .doc-actions { width: 100%; }
    .doc-actions .btn { width: 100%; justify-content: center; }
  }
</style>
