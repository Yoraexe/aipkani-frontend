<script lang="ts">
  let scrolled = $state(false);
  let mobileOpen = $state(false);

  $effect(() => {
    const handler = () => { scrolled = window.scrollY > 20; };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  });

  const navItems = [
    { href: '/', label: 'Beranda' },
    { href: '/profil', label: 'Profil' },
    { href: '/artikel', label: 'Artikel Ilmiah' },
    { href: '/institusi', label: 'Institusi' },
    { href: '/berita', label: 'Berita' },
    { href: '/galeri', label: 'Galeri' },
    { href: '/berkas', label: 'Berkas' },
  ];
</script>

<header class="site-header" class:scrolled>
  <div class="header-inner container">
    <a href="/" class="logo-group">
      <div class="logo-icon">
        <svg viewBox="0 0 32 32" fill="none" width="34" height="34">
          <circle cx="16" cy="16" r="15" fill="url(#g1)" stroke="#fff" stroke-width="1"/>
          <path d="M16 8l6 16H10L16 8z" fill="#fff" opacity="0.9"/>
          <defs><linearGradient id="g1" x1="0" y1="0" x2="32" y2="32"><stop stop-color="#353e90"/><stop offset="1" stop-color="#262E77"/></linearGradient></defs>
        </svg>
      </div>
      <span class="logo-name">AIPKANI</span>
    </a>

    <nav class="main-nav" class:open={mobileOpen}>
      {#each navItems as item}
        <a href={item.href} class="nav-link" onclick={() => mobileOpen = false}>{item.label}</a>
      {/each}
    </nav>

    <button class="mobile-toggle" onclick={() => mobileOpen = !mobileOpen} aria-label="Toggle menu">
      <span class="bar" class:open={mobileOpen}></span>
      <span class="bar" class:open={mobileOpen}></span>
      <span class="bar" class:open={mobileOpen}></span>
    </button>
  </div>
</header>

<style>
  .site-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    height: var(--header-height);
    display: flex;
    align-items: center;
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    transition: all var(--transition-base);
    border-bottom: 1px solid transparent;
  }

  .site-header.scrolled {
    background: rgba(255, 255, 255, 0.97);
    border-bottom-color: var(--neutral-200);
    box-shadow: var(--shadow-sm);
  }

  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }

  .logo-group {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    text-decoration: none;
    flex-shrink: 0;
  }

  .logo-icon { flex-shrink: 0; line-height: 0; }

  .logo-name {
    font-size: var(--font-size-lg);
    font-weight: 800;
    color: var(--primary-700);
    letter-spacing: 0.04em;
  }

  .main-nav {
    display: flex;
    align-items: center;
    gap: var(--space-1);
  }

  .nav-link {
    padding: var(--space-2) var(--space-3);
    font-size: var(--font-size-sm);
    font-weight: 500;
    color: var(--neutral-600);
    border-radius: var(--radius-md);
    transition: all var(--transition-fast);
    text-decoration: none;
  }

  .nav-link:hover {
    color: var(--primary-600);
    background: var(--primary-50);
  }

  .mobile-toggle {
    display: none;
    flex-direction: column;
    gap: 5px;
    padding: var(--space-2);
  }

  .bar {
    display: block;
    width: 22px;
    height: 2px;
    background: var(--neutral-700);
    border-radius: 2px;
    transition: all var(--transition-fast);
  }

  .bar.open:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
  .bar.open:nth-child(2) { opacity: 0; }
  .bar.open:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

  @media (max-width: 900px) {
    .mobile-toggle { display: flex; }

    .main-nav {
      position: fixed;
      top: var(--header-height);
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #ffffff;
      border-top: 1px solid var(--neutral-200);
      box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
      flex-direction: column;
      padding: var(--space-8) var(--space-6);
      gap: var(--space-2);
      transform: translateX(100%);
      transition: transform var(--transition-base);
      z-index: 200;
      overflow-y: auto;
    }

    .main-nav.open { transform: translateX(0); }

    .nav-link {
      font-size: var(--font-size-lg);
      padding: var(--space-3) var(--space-4);
      width: 100%;
      border-radius: var(--radius-md);
    }

    .nav-link:hover {
      background: var(--surface-accent);
    }
  }
</style>
