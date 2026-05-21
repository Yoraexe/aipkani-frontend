<footer class="site-footer">
  <div class="footer-inner container">
    <div class="footer-grid">
      <div class="footer-brand">
        <h3 class="footer-logo">AIPKANI</h3>
        <p class="footer-desc">Asosiasi Institusi Pendidikan Keperawatan Anestesi Indonesia</p>
        <p class="footer-desc-small">Mendorong mutu pendidikan dan profesi keperawatan anestesi di seluruh Indonesia.</p>
      </div>

      <div class="footer-links">
        <h4>Navigasi</h4>
        <a href="/">Beranda</a>
        <a href="/profil">Profil</a>
        <a href="/artikel">Artikel Ilmiah</a>
        <a href="/institusi">Institusi</a>
      </div>

      <div class="footer-links">
        <h4>Konten</h4>
        <a href="/berita">Berita</a>
        <a href="/galeri">Galeri</a>
        <a href="/berkas">Berkas</a>
      </div>

      <div class="footer-links">
        <h4>Kontak</h4>
        <p class="footer-contact">info@aipkani.id</p>
        <p class="footer-contact">(021) xxxx-xxxx</p>
      </div>
    </div>

    <div class="footer-bottom">
      <p>&copy; {new Date().getFullYear()} AIPKANI. Seluruh hak cipta dilindungi.</p>
    </div>
  </div>
</footer>

<style>
  .site-footer {
    background: var(--neutral-900);
    color: var(--neutral-300);
    padding: var(--space-12) 0 var(--space-6);
  }

  .footer-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: var(--space-8);
    margin-bottom: var(--space-8);
  }

  .footer-logo {
    font-size: var(--font-size-xl);
    font-weight: 800;
    color: #fff;
    margin-bottom: var(--space-2);
    letter-spacing: 0.03em;
  }

  .footer-desc {
    font-size: var(--font-size-sm);
    color: var(--neutral-400);
    margin-bottom: var(--space-2);
  }

  .footer-desc-small {
    font-size: var(--font-size-xs);
    color: var(--neutral-500);
    line-height: 1.5;
  }

  .footer-links h4 {
    font-size: var(--font-size-xs);
    font-weight: 600;
    color: var(--neutral-300);
    margin-bottom: var(--space-3);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .footer-links a {
    display: block;
    font-size: var(--font-size-sm);
    color: var(--neutral-400);
    margin-bottom: var(--space-2);
    transition: color var(--transition-fast);
  }

  .footer-links a:hover { color: var(--primary-400); }

  .footer-contact {
    font-size: var(--font-size-sm);
    color: var(--neutral-400);
    margin-bottom: var(--space-2);
  }

  .footer-bottom {
    border-top: 1px solid var(--neutral-800);
    padding-top: var(--space-5);
    text-align: center;
  }

  .footer-bottom p {
    font-size: var(--font-size-xs);
    color: var(--neutral-500);
  }

  @media (max-width: 768px) {
    .footer-grid {
      grid-template-columns: 1fr 1fr;
      gap: var(--space-6);
    }
  }

  @media (max-width: 480px) {
    .footer-grid { grid-template-columns: 1fr; }
  }
</style>
