<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  
  let { data } = $props();
  
  let searchQuery = $state(page.url.searchParams.get('search') || '');

  function handleSearch() {
    const url = new URL(page.url);
    if (searchQuery) {
      url.searchParams.set('search', searchQuery);
    } else {
      url.searchParams.delete('search');
    }
    url.searchParams.set('page', '1');
    goto(url.toString());
  }
</script>

<svelte:head>
  <title>Artikel Ilmiah & Riset — AIPKANI</title>
</svelte:head>

<section class="page-hero">
  <div class="hero-bg">
    <div class="glow-orb orb-1"></div>
    <div class="glow-orb orb-2"></div>
  </div>
  <div class="container relative z-10 text-center">
    <span class="badge badge-accent mb-4 fade-in-up">Jurnal & Publikasi</span>
    <h1 class="page-title fade-in-up stagger-1">Pusat Artikel Ilmiah</h1>
    <p class="page-subtitle fade-in-up stagger-2 mx-auto">Repositori nasional penelitian, kajian literatur, dan inovasi praktik keperawatan anestesi di Indonesia.</p>
  </div>
</section>

<section class="section">
  <div class="container max-w-4xl mx-auto">
    <!-- Premium Search Bar -->
    <div class="search-container fade-in-up mb-10">
      <div class="search-bar card">
        <span class="search-icon">🔎</span>
        <input 
          type="text" 
          placeholder="Cari berdasarkan judul riset, nama penulis, atau kata kunci..." 
          bind:value={searchQuery}
          onkeydown={(e) => e.key === 'Enter' && handleSearch()}
          class="search-input"
        />
        <button class="btn btn-primary search-btn" onclick={handleSearch}>Cari Jurnal</button>
      </div>
    </div>

    <!-- Article Feed -->
    <div class="article-feed">
      {#each data.articles as item, i}
        <article class="card article-card fade-in-up" style="animation-delay: {i * 0.08}s;">
          <div class="card-body">
            <div class="article-header">
              <div class="article-meta">
                <span class="meta-tag badge-primary">{item.publicationYear}</span>
                <span class="meta-journal">{item.journalName || 'Publikasi Internal'}</span>
              </div>
              <div class="article-actions">
                <button class="btn-icon" title="Simpan Kutipan">📑</button>
              </div>
            </div>
            
            <h3 class="article-title">
              <a href="/artikel/{item.id}" class="hover-underline">{item.title}</a>
            </h3>
            
            <p class="article-authors">
              <span class="text-neutral-400 mr-2">Penulis:</span>
              <span class="font-medium text-neutral-800">{item.authorsNames}</span>
            </p>
            
            <p class="article-abstract">{item.abstractText.substring(0, 250)}...</p>
            
            <div class="article-footer">
              <div class="article-tags">
                {#if item.topics && item.topics.length > 0}
                  {#each item.topics.slice(0, 3) as topic}
                    <span class="badge badge-accent">{topic}</span>
                  {/each}
                {:else}
                  <span class="badge badge-outline">Keperawatan Anestesi</span>
                {/if}
              </div>
              <div class="article-links">
                <a href="/artikel/{item.id}" class="btn-link mr-4">Baca Abstrak</a>
                {#if item.pdfUrl}
                  <a href={item.pdfUrl} target="_blank" class="btn btn-secondary btn-sm">
                    <span class="mr-2">📄</span> Unduh PDF
                  </a>
                {/if}
              </div>
            </div>
          </div>
        </article>
      {:else}
        <div class="card empty-state fade-in-up">
          <div class="py-12 text-center">
            <span class="text-5xl mb-4 block">📚</span>
            <h3 class="text-xl font-bold text-neutral-900 mb-2">Belum ada publikasi ditemukan</h3>
            <p class="text-neutral-500">Gunakan kata kunci yang berbeda atau telusuri direktori lengkap kami.</p>
            <button class="btn btn-secondary mt-6" onclick={() => {searchQuery=''; handleSearch();}}>Reset Pencarian</button>
          </div>
        </div>
      {/each}
    </div>

    <!-- Pagination Placeholder -->
    {#if data.pagination?.totalPages > 1}
      <div class="pagination-wrap mt-10 flex justify-center">
        <button class="btn btn-secondary mx-2">Sebelumnya</button>
        <button class="btn btn-primary mx-2">Selanjutnya</button>
      </div>
    {/if}
  </div>
</section>

<style>
  /* Utilities */
  .relative { position: relative; }
  .z-10 { z-index: 10; }
  .text-center { text-align: center; }
  .mb-2 { margin-bottom: var(--space-2); }
  .mb-4 { margin-bottom: var(--space-4); }
  .mb-10 { margin-bottom: var(--space-10); }
  .mt-6 { margin-top: var(--space-6); }
  .mt-10 { margin-top: var(--space-10); }
  .mr-2 { margin-right: var(--space-2); }
  .mr-4 { margin-right: var(--space-4); }
  .mx-auto { margin-left: auto; margin-right: auto; }
  .mx-2 { margin-left: var(--space-2); margin-right: var(--space-2); }
  .max-w-4xl { max-width: 56rem; }
  .text-xl { font-size: var(--font-size-xl); }
  .text-5xl { font-size: 3rem; }
  .font-bold { font-weight: 700; }
  .font-medium { font-weight: 500; }
  .text-neutral-400 { color: var(--neutral-400); }
  .text-neutral-500 { color: var(--neutral-500); }
  .text-neutral-800 { color: var(--neutral-800); }
  .text-neutral-900 { color: var(--neutral-900); }
  .block { display: block; }
  .flex { display: flex; }
  .justify-center { justify-content: center; }
  .py-12 { padding-top: var(--space-12); padding-bottom: var(--space-12); }

  /* Hero */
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

  /* Search */
  .search-bar {
    display: flex;
    align-items: center;
    padding: var(--space-2) var(--space-2) var(--space-2) var(--space-5);
    border-radius: var(--radius-full);
  }

  .search-icon { font-size: 1.25rem; opacity: 0.5; }

  .search-input {
    flex: 1;
    border: none;
    background: transparent;
    padding: var(--space-3) var(--space-4);
    font-size: var(--font-size-base);
    font-family: var(--font-family);
    color: var(--neutral-900);
    outline: none;
  }

  .search-btn {
    border-radius: var(--radius-full);
    padding: var(--space-3) var(--space-8);
  }

  /* Feed */
  .article-feed {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
  }

  .article-card {
    transition: all var(--transition-base);
    border-left: 4px solid transparent;
  }

  .article-card:hover {
    border-left-color: var(--primary-500);
  }

  .article-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-4);
  }

  .article-meta {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .meta-tag {
    padding: 2px 10px;
    border-radius: var(--radius-full);
    font-size: 0.7rem;
    font-weight: 700;
  }

  .meta-journal {
    font-size: var(--font-size-sm);
    color: var(--neutral-500);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .btn-icon {
    font-size: 1.25rem;
    color: var(--neutral-400);
    transition: color var(--transition-fast);
  }
  
  .btn-icon:hover { color: var(--primary-500); }

  .article-title {
    font-size: var(--font-size-xl);
    font-weight: 800;
    color: var(--neutral-900);
    margin-bottom: var(--space-3);
    line-height: 1.4;
    letter-spacing: -0.01em;
  }

  .hover-underline:hover { color: var(--primary-600); text-decoration: underline; }

  .article-authors {
    font-size: var(--font-size-sm);
    margin-bottom: var(--space-4);
    padding-bottom: var(--space-4);
    border-bottom: 1px solid var(--neutral-100);
  }

  .article-abstract {
    color: var(--neutral-600);
    line-height: 1.8;
    margin-bottom: var(--space-6);
  }

  .article-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .article-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  .badge-outline {
    background: transparent;
    border: 1px solid var(--neutral-300);
    color: var(--neutral-600);
    padding: 2px 10px;
    border-radius: var(--radius-full);
    font-size: 0.7rem;
    font-weight: 600;
  }

  .article-links {
    display: flex;
    align-items: center;
  }

  .btn-link {
    font-size: var(--font-size-sm);
    font-weight: 700;
    color: var(--primary-600);
    transition: color var(--transition-fast);
  }

  .btn-link:hover { color: var(--primary-800); }

  .btn-sm { padding: var(--space-2) var(--space-4); font-size: var(--font-size-sm); }

  @media (max-width: 768px) {
    .search-bar { flex-direction: column; padding: var(--space-4); border-radius: var(--radius-xl); gap: var(--space-3); }
    .search-input { width: 100%; text-align: center; padding: var(--space-2); }
    .search-icon { display: none; }
    .search-btn { width: 100%; }
    .article-footer { flex-direction: column; align-items: flex-start; gap: var(--space-5); }
    .article-links { width: 100%; justify-content: space-between; }
  }
</style>
