<script lang="ts">
  let { data } = $props();
</script>

<svelte:head>
  <title>Detail Galeri — AIPKANI</title>
</svelte:head>

<section class="page-hero">
  <div class="container">
    <a href="/galeri" class="back-link">← Kembali ke Album</a>
    <h1 class="page-title fade-in-up">Foto & Video</h1>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="media-grid">
      {#each data.media as item, i}
        <div class="media-item fade-in-up" style="animation-delay: {i * 0.05}s;">
          {#if item.mediaType === 'mp4'}
            <video controls src={item.url} class="media-content">
              <track kind="captions" />
            </video>
          {:else}
            <img src={item.url} alt={item.title} class="media-content" />
          {/if}
          <div class="media-info">
            <p class="media-title">{item.title}</p>
          </div>
        </div>
      {:else}
        <div class="empty-state">
          <p>Belum ada foto atau video dalam album ini.</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .page-hero {
    background: linear-gradient(135deg, var(--primary-700), var(--primary-900));
    color: #fff;
    padding: var(--space-12) 0 var(--space-10);
  }
  .back-link { display: inline-block; color: rgba(255,255,255,0.7); text-decoration: none; font-size: var(--font-size-sm); margin-bottom: var(--space-4); transition: color var(--transition-base); }
  .back-link:hover { color: #fff; }
  .page-title { font-size: var(--font-size-2xl); font-weight: 800; }

  .media-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-5);
  }

  .media-item {
    background: #fff;
    border-radius: var(--radius-lg);
    border: 1px solid var(--neutral-200);
    overflow: hidden;
    box-shadow: var(--shadow-sm);
  }

  .media-content {
    width: 100%;
    aspect-ratio: 16/9;
    object-fit: cover;
    display: block;
    background: var(--neutral-100);
  }

  .media-info { padding: var(--space-3); }
  .media-title { font-size: var(--font-size-sm); font-weight: 500; color: var(--neutral-700); }

  .empty-state { text-align: center; padding: var(--space-12); grid-column: 1 / -1; color: var(--neutral-400); font-style: italic; }

  @media (max-width: 1024px) { .media-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 480px) { .media-grid { grid-template-columns: 1fr; } }
</style>
