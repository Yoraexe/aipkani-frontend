<script lang="ts">
  import { api } from '$lib/api';
  import { goto } from '$app/navigation';

  let email = $state('');
  let password = $state('');
  let loading = $state(false);
  let error = $state('');

  async function handleLogin(e: Event) {
    e.preventDefault();
    loading = true;
    error = '';

    try {
      const apiBase = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8787';
      const res = await fetch(`${apiBase}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const result = await res.json();
      
      if (result.success) {
        // Save token to localStorage for now
        localStorage.setItem('aipkani_token', result.data.token);
        localStorage.setItem('aipkani_user', JSON.stringify(result.data.user));
        
        // Redirect to dashboard
        goto('/dashboard');
      } else {
        error = result.message || 'Kredensial tidak valid. Silakan periksa kembali email dan kata sandi Anda.';
      }
    } catch (err) {
      error = 'Koneksi ke peladen gagal. Pastikan sistem backend beroperasi.';
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Otentikasi Sistem — AIPKANI</title>
</svelte:head>

<div class="login-wrapper">
  <div class="hero-bg">
    <div class="glow-orb orb-1"></div>
    <div class="glow-orb orb-2"></div>
    <div class="glow-orb orb-3"></div>
  </div>

  <div class="login-container">
    <div class="card card-glass login-card fade-in-up">
      <div class="login-header">
        <div class="logo-wrapper">
          <div class="logo-icon">
            <span class="text-4xl">🔐</span>
          </div>
        </div>
        <h1 class="text-2xl font-bold text-neutral-900 mb-1">Portal Manajemen</h1>
        <p class="text-sm text-neutral-500">Otentikasi Khusus Pengurus Nasional AIPKANI</p>
      </div>

      <form onsubmit={handleLogin} class="login-form">
        {#if error}
          <div class="error-alert fade-in-up">{error}</div>
        {/if}

        <div class="form-group">
          <label for="email">Alamat Email Resmi</label>
          <div class="input-wrapper">
            <span class="input-icon">✉️</span>
            <input 
              type="email" 
              id="email" 
              placeholder="sekretariat@aipkani.id" 
              bind:value={email} 
              required 
            />
          </div>
        </div>

        <div class="form-group">
          <label for="password">Kata Sandi</label>
          <div class="input-wrapper">
            <span class="input-icon">🔑</span>
            <input 
              type="password" 
              id="password" 
              placeholder="••••••••" 
              bind:value={password} 
              required 
            />
          </div>
        </div>

        <button type="submit" class="btn btn-primary btn-block mt-4" disabled={loading}>
          {loading ? 'Memvalidasi Kredensial...' : 'Masuk ke Sistem'}
        </button>
      </form>

      <div class="login-footer">
        <a href="/" class="back-link">
          <span class="mr-2">←</span> Kembali ke Beranda Publik
        </a>
      </div>
    </div>
    
    <p class="copyright fade-in-up stagger-1">
      &copy; {new Date().getFullYear()} Asosiasi Institusi Pendidikan Keperawatan Anestesi Indonesia.<br/>
      Sistem Informasi Terpadu Skala Nasional.
    </p>
  </div>
</div>

<style>
  /* Utilities */
  .text-4xl { font-size: 2.25rem; }
  .text-2xl { font-size: var(--font-size-2xl); }
  .text-sm { font-size: var(--font-size-sm); }
  .font-bold { font-weight: 800; }
  .text-neutral-500 { color: var(--neutral-500); }
  .text-neutral-900 { color: var(--neutral-900); }
  .mb-1 { margin-bottom: var(--space-1); }
  .mt-4 { margin-top: var(--space-4); }
  .mr-2 { margin-right: var(--space-2); }

  /* Layout */
  .login-wrapper {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    background-color: var(--neutral-50);
    overflow: hidden;
    padding: var(--space-4);
  }

  .hero-bg { position: absolute; inset: 0; z-index: 0; }
  .glow-orb { position: absolute; border-radius: 50%; filter: blur(90px); z-index: 0; opacity: 0.6; }
  .orb-1 { top: -10%; left: -10%; width: 600px; height: 600px; background: rgba(37, 99, 235, 0.15); }
  .orb-2 { bottom: -10%; right: -10%; width: 500px; height: 500px; background: rgba(16, 185, 129, 0.15); }
  .orb-3 { top: 40%; left: 40%; width: 300px; height: 300px; background: rgba(30, 58, 138, 0.1); }

  .login-container {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: 440px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .login-card {
    width: 100%;
    padding: var(--space-8);
    background: rgba(255, 255, 255, 0.85);
  }

  .login-header {
    text-align: center;
    margin-bottom: var(--space-8);
  }

  .logo-wrapper {
    margin-bottom: var(--space-4);
    display: flex;
    justify-content: center;
  }

  .logo-icon {
    width: 72px;
    height: 72px;
    background: linear-gradient(135deg, var(--primary-100), var(--surface-accent));
    border-radius: var(--radius-xl);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: var(--shadow-sm);
    border: 1px solid var(--primary-200);
  }

  /* Form Elements */
  .login-form {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .form-group label {
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--neutral-600);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
  }

  .input-icon {
    position: absolute;
    left: 16px;
    font-size: 1.1rem;
    pointer-events: none;
    opacity: 0.6;
  }

  .form-group input {
    width: 100%;
    padding: var(--space-3) var(--space-4) var(--space-3) 48px;
    border: 1.5px solid var(--neutral-300);
    border-radius: var(--radius-lg);
    outline: none;
    font-family: var(--font-family);
    font-size: var(--font-size-sm);
    color: var(--neutral-900);
    background: rgba(255, 255, 255, 0.9);
    transition: all var(--transition-fast);
  }

  .form-group input:focus {
    border-color: var(--primary-500);
    box-shadow: 0 0 0 3px var(--primary-50);
    background: #fff;
  }

  .error-alert {
    padding: var(--space-3) var(--space-4);
    background: #fef2f2;
    color: #991b1b;
    border: 1px solid #fecaca;
    border-radius: var(--radius-lg);
    font-size: var(--font-size-sm);
    text-align: center;
    font-weight: 600;
  }

  .btn-block {
    width: 100%;
    padding: var(--space-3) var(--space-4);
    font-size: var(--font-size-base);
  }

  /* Footer */
  .login-footer {
    margin-top: var(--space-8);
    padding-top: var(--space-5);
    border-top: 1px solid var(--neutral-200);
    text-align: center;
  }

  .back-link {
    display: inline-flex;
    align-items: center;
    color: var(--neutral-500);
    font-size: var(--font-size-sm);
    font-weight: 600;
    transition: color var(--transition-fast);
  }

  .back-link:hover { color: var(--primary-600); }

  .copyright {
    margin-top: var(--space-6);
    text-align: center;
    font-size: 0.7rem;
    color: var(--neutral-500);
    line-height: 1.6;
  }

  @media (max-width: 480px) {
    .login-card { padding: var(--space-6) var(--space-5); }
    .logo-icon { width: 64px; height: 64px; }
  }
</style>
