<script lang="ts">
  let { data } = $props();

  let aboutText = $derived(data.profiles.find((p:any) => p.title?.toLowerCase().includes('tentang'))?.content || 
    'Asosiasi Institusi Pendidikan Keperawatan Anestesi Indonesia (AIPKANI) merupakan wadah dan organisasi profesi tingkat nasional yang menaungi serta mendorong peningkatan mutu pendidikan keperawatan anestesi di seluruh Indonesia.\n\nKami berdedikasi untuk mencetak tenaga profesional kesehatan yang kompeten, etis, dan berdaya saing global melalui standardisasi kurikulum, kolaborasi antar-kampus, serta advokasi kebijakan publik.');
    
  let visiText = $derived(data.profiles.find((p:any) => p.title?.toLowerCase().includes('visi'))?.content || 
    'Menjadi asosiasi terdepan di tingkat nasional dan regional dalam peningkatan kualitas pendidikan tinggi keperawatan anestesi yang adaptif terhadap perkembangan ilmu pengetahuan dan teknologi kesehatan.');
    
  let misiList = $derived(data.profiles.find((p:any) => p.title?.toLowerCase().includes('misi'))?.content?.split('\n').filter(Boolean) || [
    'Meningkatkan standar kurikulum pendidikan keperawatan anestesi nasional.',
    'Mendorong kolaborasi riset dan publikasi ilmiah bereputasi.',
    'Meningkatkan kapasitas kompetensi tenaga pendidik dan instruktur klinis.',
    'Membangun kemitraan strategis dengan institusi pelayanan kesehatan.'
  ]);

  let contacts = $derived({
    email: data.contacts?.email || 'sekretariat@aipkani.id',
    phone: data.contacts?.phone || '(021) 1234-5678',
    address: data.contacts?.address || 'Gedung Pusat Pendidikan Medis Lt. 4\nJl. Kebangsaan No. 45, Jakarta'
  });

  let structures = $derived(data.structures?.length > 0 ? data.structures : Array.from({ length: 8 }, (_, i) => ({
    name: 'Nama Pejabat Resmi',
    position: `Ketua Divisi ${i + 1}`,
    photoUrl: ''
  })));
</script>

<svelte:head>
  <title>Profil Organisasi — AIPKANI</title>
  <meta name="description" content="Visi, misi, sejarah, dan struktur organisasi AIPKANI tingkat nasional." />
</svelte:head>

<section class="page-hero">
  <div class="hero-bg">
    <div class="glow-orb orb-1"></div>
    <div class="glow-orb orb-2"></div>
  </div>
  <div class="container relative z-10 text-center">
    <span class="badge badge-primary mb-4 fade-in-up">Mengenal AIPKANI</span>
    <h1 class="page-title fade-in-up stagger-1">Profil Organisasi</h1>
    <p class="page-subtitle fade-in-up stagger-2 mx-auto">Visi, misi, dan struktur kepengurusan Asosiasi Institusi Pendidikan Keperawatan Anestesi Indonesia.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="profile-grid">
      <div class="profile-content">
        <div class="card card-glass p-8 mb-8 fade-in-up">
          <h2 class="section-heading"><span class="text-gradient">Tentang AIPKANI</span></h2>
          <div class="text-body whitespace-pre-wrap">{aboutText}</div>
        </div>

        <div class="grid grid-2 gap-6 mb-8">
          <div class="card p-6 fade-in-up stagger-1 border-top-accent">
            <div class="icon-box">🔭</div>
            <h2 class="section-heading">Visi</h2>
            <p class="text-body">{visiText}</p>
          </div>

          <div class="card p-6 fade-in-up stagger-2 border-top-primary">
            <div class="icon-box">🎯</div>
            <h2 class="section-heading">Misi</h2>
            <ul class="mission-list text-body">
              {#each misiList as misi}
                <li>{misi}</li>
              {/each}
            </ul>
          </div>
        </div>
      </div>

      <aside class="profile-sidebar fade-in-up stagger-3">
        <div class="card bg-slate">
          <h3 class="sidebar-title">Pusat Informasi & Kontak</h3>
          <div class="contact-item">
            <span class="contact-icon">✉️</span>
            <div>
              <span class="contact-label">Email Resmi</span>
              <span class="contact-value">{contacts.email}</span>
            </div>
          </div>
          <div class="contact-item">
            <span class="contact-icon">📞</span>
            <div>
              <span class="contact-label">Hotline</span>
              <span class="contact-value">{contacts.phone}</span>
            </div>
          </div>
          <div class="contact-item">
            <span class="contact-icon">🏢</span>
            <div>
              <span class="contact-label">Alamat Sekretariat</span>
              <span class="contact-value whitespace-pre-wrap">{contacts.address}</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</section>

<!-- Struktur Organisasi -->
<section class="section structure-section">
  <div class="container">
    <div class="text-center mb-12">
      <h2 class="section-title">Struktur Organisasi</h2>
      <p class="section-subtitle mx-auto">Susunan Dewan Pengurus Pusat (DPP) AIPKANI Periode 2025-2030</p>
    </div>
    
    <div class="grid grid-4 structure-grid">
      {#each structures as structure, i}
        <div class="card structure-card fade-in-up" style="animation-delay: {i * 0.05}s;">
          <div class="structure-avatar bg-gradient" style={structure.photoUrl ? `background-image: url('${structure.photoUrl}'); background-size: cover;` : ''}>
            {#if !structure.photoUrl}
              <span class="avatar-icon">👤</span>
            {/if}
          </div>
          <div class="structure-info">
            <h4>{structure.name}</h4>
            <p class="structure-position">{structure.position}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  /* Common Utilities */
  .relative { position: relative; }
  .z-10 { z-index: 10; }
  .text-center { text-align: center; }
  .mb-4 { margin-bottom: var(--space-4); }
  .mb-8 { margin-bottom: var(--space-8); }
  .mb-12 { margin-bottom: var(--space-12); }
  .p-6 { padding: var(--space-6); }
  .p-8 { padding: var(--space-8); }
  .mx-auto { margin-left: auto; margin-right: auto; }
  .gap-6 { gap: var(--space-6); }

  /* Hero Section */
  .page-title {
    font-size: var(--font-size-4xl);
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

  /* Typography & Layout */
  .profile-grid {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: var(--space-10);
    align-items: start;
  }

  .section-heading {
    font-size: var(--font-size-xl);
    font-weight: 800;
    color: var(--neutral-900);
    margin-bottom: var(--space-4);
  }

  .text-body {
    color: var(--neutral-600);
    line-height: 1.8;
  }

  /* Cards */
  .border-top-accent { border-top: 4px solid var(--accent-500); }
  .border-top-primary { border-top: 4px solid var(--primary-500); }

  .icon-box {
    width: 48px;
    height: 48px;
    background: var(--primary-50);
    border-radius: var(--radius-lg);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    margin-bottom: var(--space-4);
  }

  /* Lists */
  .mission-list {
    list-style: none;
    padding: 0;
  }

  .mission-list li {
    position: relative;
    padding-left: var(--space-6);
    margin-bottom: var(--space-3);
  }

  .mission-list li::before {
    content: '→';
    position: absolute;
    left: 0;
    color: var(--primary-600);
    font-weight: bold;
  }

  /* Sidebar */
  .bg-slate {
    background: var(--neutral-900);
    color: white;
    padding: var(--space-6);
  }

  .sidebar-title {
    font-size: var(--font-size-lg);
    font-weight: 700;
    margin-bottom: var(--space-6);
    padding-bottom: var(--space-4);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .contact-item {
    display: flex;
    align-items: flex-start;
    gap: var(--space-4);
    margin-bottom: var(--space-5);
  }

  .contact-item:last-child { margin-bottom: 0; }

  .contact-icon {
    font-size: 1.25rem;
    background: rgba(255,255,255,0.1);
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-md);
  }

  .contact-label {
    display: block;
    font-size: var(--font-size-xs);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--neutral-400);
    margin-bottom: 2px;
  }

  .contact-value {
    display: block;
    font-size: var(--font-size-sm);
    font-weight: 500;
    color: var(--neutral-100);
    line-height: 1.5;
  }

  /* Structure */
  .structure-section {
    background: var(--surface-accent);
    border-top: 1px solid var(--neutral-200);
  }

  .structure-card {
    text-align: center;
    padding: var(--space-6);
  }

  .structure-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    margin: 0 auto var(--space-4);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: var(--shadow-sm);
    border: 3px solid white;
  }

  .bg-gradient { background: linear-gradient(135deg, var(--primary-100), var(--primary-300)); }
  .avatar-icon { font-size: 2rem; color: var(--primary-700); }

  .structure-info h4 {
    font-size: var(--font-size-base);
    font-weight: 700;
    color: var(--neutral-900);
    margin-bottom: var(--space-1);
  }

  .structure-position {
    font-size: var(--font-size-sm);
    color: var(--primary-600);
    font-weight: 600;
  }

  @media (max-width: 1024px) {
    .profile-grid { grid-template-columns: 1fr; }
    .grid-4 { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 768px) {
    .page-title { font-size: var(--font-size-3xl); }
    .grid-2 { grid-template-columns: 1fr; }
  }

  @media (max-width: 480px) {
    .grid-4 { grid-template-columns: 1fr; }
  }
</style>
