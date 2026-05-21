<script lang="ts">
  let { data } = $props();
</script>

<svelte:head>
  <title>Berita & Informasi — AIPKANI</title>
  <meta name="description" content="Portal berita, informasi resmi, dan kegiatan terkini dari jaringan AIPKANI nasional." />
</svelte:head>

<section class="page-hero">
  <div class="hero-bg">
    <div class="glow-orb orb-1"></div>
    <div class="glow-orb orb-2"></div>
  </div>
  <div class="container relative z-10 text-center">
    <span class="badge badge-primary mb-4 fade-in-up">Portal Media</span>
    <h1 class="page-title fade-in-up stagger-1">Berita & Informasi Terkini</h1>
    <p class="page-subtitle fade-in-up stagger-2 mx-auto">Liputan kegiatan, pengumuman resmi, dan perkembangan terbaru dari seluruh jaringan AIPKANI nasional.</p>
  </div>
</section>

<section class="section">
  <div class="container max-w-6xl mx-auto">
    <div class="news-grid">
      {#each data.news as item, i}
        <article class="card news-card fade-in-up" style="animation-delay: {i * 0.08}s;">
          <div class="news-thumb-wrapper">
            <div class="news-thumb" style="background-image: url({item.coverImageUrl || ''});"></div>
            <div class="news-date-badge">
              <span class="date-day">{new Date(item.createdAt).getDate()}</span>
              <span class="date-month">{new Date(item.createdAt).toLocaleDateString('id-ID', { month: 'short' })}</span>
            </div>
          </div>
          
          <div class="news-body">
            <span class="badge badge-accent mb-3">Kegiatan</span>
            <h3 class="news-title">
              <a href="/berita/{item.id}" class="hover-underline">{item.title}</a>
            </h3>
            <p class="news-excerpt">{(item.content || '').substring(0, 150)}...</p>
            
            <div class="news-footer mt-5">
              <a href="/berita/{item.id}" class="read-more-link">
                Baca Selengkapnya <span class="arrow">→</span>
              </a>
            </div>
          </div>
        </article>
      {:else}
        <div class="card empty-state fade-in-up">
          <div class="py-12 text-center">
            <span class="text-5xl mb-4 block">📰</span>
            <h3 class="text-xl font-bold text-neutral-900 mb-2">Belum Ada Publikasi Berita</h3>
            <p class="text-neutral-500">Berita dan informasi resmi terbaru akan segera ditampilkan di sini.</p>
          </div>
        </div>
      {/each}
    </div>

    {#if data.pagination?.totalPages > 1}
      <div class="pagination-wrap mt-12 flex justify-center fade-in-up">
        <button class="btn btn-secondary mx-2">Berita Sebelumnya</button>
        <button class="btn btn-primary mx-2">Berita Selanjutnya</button>
      </div>
    {/if}
  </div>
</section>

<style>
  /* Utilities */
  .relative { position: relative; }
  .z-10 { z-index: 10; }
  .text-center { text-align: center; }
  .mb-3 { margin-bottom: var(--space-3); }
  .mb-4 { margin-bottom: var(--space-4); }
  .mt-5 { margin-top: var(--space-5); }
  .mt-12 { margin-top: var(--space-12); }
  .mx-auto { margin-left: auto; margin-right: auto; }
  .max-w-6xl { max-width: 72rem; }
  .text-xl { font-size: var(--font-size-xl); }
  .text-5xl { font-size: 3rem; }
  .font-bold { font-weight: 700; }
  .text-neutral-500 { color: var(--neutral-500); }
  .text-neutral-900 { color: var(--neutral-900); }
  .block { display: block; }
  .flex { display: flex; }
  .justify-center { justify-content: center; }
  .py-12 { padding-top: var(--space-12); padding-bottom: var(--space-12); }
  .mx-2 { margin-left: var(--space-2); margin-right: var(--space-2); }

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
    max-width: 680px;
    line-height: 1.6;
  }

  /* Grid & Cards */
  .news-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-8);
  }

  .news-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 0; /* Remove default card padding */
    transition: all var(--transition-base);
  }

  .news-card:hover {
    transform: translateY(-6px);
  }

  .news-thumb-wrapper {
    position: relative;
    width: 100%;
    padding-top: 56.25%; /* 16:9 Aspect Ratio */
    overflow: hidden;
    border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
  }

  .news-thumb {
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(135deg, var(--primary-100), var(--primary-300));
    background-size: cover;
    background-position: center;
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .news-card:hover .news-thumb {
    transform: scale(1.05);
  }

  .news-date-badge {
    position: absolute;
    top: var(--space-4);
    right: var(--space-4);
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(4px);
    border-radius: var(--radius-lg);
    padding: var(--space-2) var(--space-3);
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: var(--shadow-md);
    min-width: 60px;
  }

  .date-day {
    font-size: var(--font-size-xl);
    font-weight: 800;
    color: var(--primary-800);
    line-height: 1;
  }

  .date-month {
    font-size: 0.65rem;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--neutral-500);
    margin-top: 2px;
  }

  .news-body {
    padding: var(--space-6);
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .news-title {
    font-size: var(--font-size-lg);
    font-weight: 800;
    color: var(--neutral-900);
    margin-bottom: var(--space-3);
    line-height: 1.4;
  }

  .hover-underline { text-decoration: none; color: inherit; transition: color var(--transition-fast); }
  .hover-underline:hover { color: var(--primary-600); }

  .news-excerpt {
    font-size: var(--font-size-sm);
    color: var(--neutral-600);
    line-height: 1.7;
    margin-bottom: var(--space-4);
    flex: 1;
  }

  .news-footer {
    border-top: 1px solid var(--neutral-100);
    padding-top: var(--space-4);
  }

  .read-more-link {
    display: inline-flex;
    align-items: center;
    font-size: var(--font-size-sm);
    font-weight: 700;
    color: var(--primary-600);
    transition: all var(--transition-fast);
  }

  .read-more-link .arrow {
    margin-left: var(--space-2);
    transition: transform var(--transition-fast);
  }

  .read-more-link:hover { color: var(--primary-800); }
  .read-more-link:hover .arrow { transform: translateX(4px); }

  .empty-state { grid-column: 1 / -1; }

  @media (max-width: 1024px) {
    .news-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 640px) {
    .news-grid { grid-template-columns: 1fr; }
    .news-body { padding: var(--space-5); }
  }
</style>
