<script lang="ts">
  import { page } from '$app/state';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import '../app.css';

  let { children } = $props();
  
  // Routes that should NOT show the public header/footer
  let isDashboard = $derived(page.url.pathname.startsWith('/dashboard'));
  let isLogin = $derived(page.url.pathname === '/login');
  let hidePublicUI = $derived(isDashboard || isLogin);
</script>

{#if !hidePublicUI}
  <Header />
  <main class="page-main">
    {@render children()}
  </main>
  <Footer />
{:else}
  <main class="auth-main">
    {@render children()}
  </main>
{/if}

<style>
  .page-main {
    margin-top: var(--header-height);
    min-height: calc(100vh - var(--header-height));
  }
  .auth-main {
    min-height: 100vh;
  }
</style>
