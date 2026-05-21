<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';

  let { children } = $props();
  let user = $state<any>(null);
  let loading = $state(true);

  onMount(() => {
    const token = localStorage.getItem('aipkani_token');
    const userData = localStorage.getItem('aipkani_user');

    if (!token || !userData) {
      goto('/login');
    } else {
      user = JSON.parse(userData);
      loading = false;
    }
  });

  function handleLogout() {
    localStorage.removeItem('aipkani_token');
    localStorage.removeItem('aipkani_user');
    goto('/login');
  }
</script>

{#if !loading}
  <div class="dashboard-layout">
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo-small">
           <svg viewBox="0 0 80 80" fill="none" width="32" height="32">
            <circle cx="40" cy="40" r="38" fill="#fff" stroke="#262E77" stroke-width="2"/>
            <path d="M40 18l16 44H24L40 18z" fill="#262E77"/>
          </svg>
          <span>AIPKANI Admin</span>
        </div>
      </div>

      <nav class="sidebar-nav">
        <a href="/dashboard" class="nav-item" class:active={$page.url.pathname === '/dashboard'}>🏠 Dashboard</a>
        {#if user?.role === 'superadmin'}
          <a href="/dashboard/users" class="nav-item" class:active={$page.url.pathname.startsWith('/dashboard/users')}>👥 Kelola Pengguna</a>
        {/if}
        <a href="/dashboard/news" class="nav-item" class:active={$page.url.pathname.startsWith('/dashboard/news')}>📰 Kelola Berita</a>
        <a href="/dashboard/articles" class="nav-item" class:active={$page.url.pathname.startsWith('/dashboard/articles')}>📚 Kelola Artikel</a>
        <a href="/dashboard/institutions" class="nav-item" class:active={$page.url.pathname.startsWith('/dashboard/institutions')}>🏫 Institusi Pendidikan</a>
        <a href="/dashboard/documents" class="nav-item" class:active={$page.url.pathname.startsWith('/dashboard/documents')}>📁 Berkas Resmi</a>
        <a href="/dashboard/gallery" class="nav-item" class:active={$page.url.pathname.startsWith('/dashboard/gallery')}>🖼️ Galeri Media</a>
        <a href="/dashboard/profiles" class="nav-item" class:active={$page.url.pathname.startsWith('/dashboard/profiles')}>🏢 Profil Organisasi</a>
        <a href="/dashboard/structures" class="nav-item" class:active={$page.url.pathname.startsWith('/dashboard/structures')}>👥 Struktur DPP</a>
      </nav>

      <div class="sidebar-footer">
        <div class="user-info">
          <p class="user-name">{user.name}</p>
          <p class="user-role">{user.role}</p>
        </div>
        <button class="btn-logout" onclick={handleLogout}>Keluar</button>
      </div>
    </aside>

    <main class="dashboard-main">
      <header class="top-bar">
        <h2 class="page-title">Management Dashboard</h2>
      </header>
      <div class="content-area">
        {@render children()}
      </div>
    </main>
  </div>
{/if}

<style>
  :global(body) { background: var(--neutral-50); }

  .dashboard-layout {
    display: flex;
    min-height: 100vh;
  }

  .sidebar {
    width: 260px;
    background: var(--neutral-900);
    color: #fff;
    display: flex;
    flex-direction: column;
    position: fixed;
    height: 100vh;
  }

  .sidebar-header {
    padding: var(--space-6);
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }

  .logo-small { display: flex; align-items: center; gap: var(--space-3); font-weight: 800; font-size: var(--font-size-base); }

  .sidebar-nav {
    flex: 1;
    padding: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    overflow-y: auto;
  }

  .sidebar-nav::-webkit-scrollbar {
    width: 6px;
  }
  
  .sidebar-nav::-webkit-scrollbar-track {
    background: transparent;
  }
  
  .sidebar-nav::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
  }
  
  .sidebar-nav::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  .nav-item {
    display: block;
    padding: var(--space-3) var(--space-4);
    color: rgba(255,255,255,0.6);
    text-decoration: none;
    border-radius: var(--radius-lg);
    font-size: var(--font-size-sm);
    font-weight: 600;
    transition: all var(--transition-base);
  }

  .nav-item:hover { background: rgba(255,255,255,0.05); color: #fff; }
  .nav-item.active { background: var(--primary-600); color: #fff; }

  .sidebar-footer {
    padding: var(--space-6);
    background: rgba(0,0,0,0.2);
  }

  .user-info { margin-bottom: var(--space-4); }
  .user-name { font-weight: 700; font-size: var(--font-size-sm); }
  .user-role { font-size: 0.7rem; color: var(--primary-400); font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }

  .btn-logout {
    width: 100%;
    padding: var(--space-2) var(--space-3);
    background: rgba(255,255,255,0.1);
    border: 1px solid rgba(255,255,255,0.05);
    color: #fff;
    border-radius: var(--radius-md);
    cursor: pointer;
    font-size: var(--font-size-xs);
    font-weight: 700;
    text-transform: uppercase;
    transition: all var(--transition-base);
  }
  .btn-logout:hover { background: #ef4444; border-color: #ef4444; }

  .dashboard-main {
    flex: 1;
    margin-left: 260px;
    display: flex;
    flex-direction: column;
  }

  .top-bar {
    background: #fff;
    padding: var(--space-4) var(--space-8);
    border-bottom: 1px solid var(--neutral-200);
    box-shadow: var(--shadow-sm);
  }

  .page-title { font-size: var(--font-size-lg); font-weight: 800; color: var(--neutral-900); }

  .content-area {
    padding: var(--space-8);
    flex: 1;
  }
</style>
