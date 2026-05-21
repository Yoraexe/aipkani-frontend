<script lang="ts">
  let { data } = $props();
  
  let searchQuery = $state('');
  let filterJenjang = $state('');
  let filterStatus = $state('');
  let filterAkreditasi = $state('');

  let filteredInstitutions = $derived(
    data.institutions.filter((item: any) => {
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.studyProgram.toLowerCase().includes(searchQuery.toLowerCase());
      const matchJenjang = filterJenjang === '' || item.degreeLevel === filterJenjang;
      const matchStatus = filterStatus === '' || item.status === filterStatus;
      const matchAkreditasi = filterAkreditasi === '' || item.accreditation === filterAkreditasi;
      
      return matchSearch && matchJenjang && matchStatus && matchAkreditasi;
    })
  );
</script>

<svelte:head>
  <title>Institusi Pendidikan — AIPKANI</title>
  <meta name="description" content="Direktori institusi pendidikan keperawatan anestesi di Indonesia." />
</svelte:head>

<section class="page-hero">
  <div class="hero-bg">
    <div class="glow-orb orb-1"></div>
    <div class="glow-orb orb-2"></div>
  </div>
  <div class="container relative z-10 text-center">
    <span class="badge badge-primary mb-4 fade-in-up">Direktori Nasional</span>
    <h1 class="page-title fade-in-up stagger-1">Institusi Pendidikan</h1>
    <p class="page-subtitle fade-in-up stagger-2 mx-auto">Direktori lengkap program studi keperawatan anestesi di seluruh provinsi Indonesia yang terdaftar resmi di AIPKANI.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <!-- Map Placeholder (Premium UI) -->
    <div class="card card-glass map-placeholder fade-in-up mb-8">
      <div class="map-overlay">
        <div class="map-icon-wrap">
          <span class="text-4xl">🗺️</span>
        </div>
        <h3 class="mt-4 text-xl font-bold text-neutral-900">Peta Sebaran Nasional</h3>
        <p class="text-neutral-500 mt-2 max-w-lg mx-auto">Jelajahi lokasi kampus secara interaktif melalui integrasi peta digital yang akan segera hadir.</p>
        <button class="btn btn-secondary mt-6">Aktifkan Peta</button>
      </div>
    </div>

    <!-- Smart Filters -->
    <div class="filter-card card fade-in-up stagger-1 mb-8">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="Ketik nama kampus atau program studi..." bind:value={searchQuery} class="search-input" />
      </div>
      <div class="filter-group">
        <select bind:value={filterJenjang} class="filter-select">
          <option value="">Semua Jenjang</option>
          <option value="D3">Diploma 3 (D3)</option>
          <option value="D4/S1">Sarjana Terapan (D4) / S1</option>
          <option value="S2">Magister (S2)</option>
          <option value="Profesi">Program Profesi</option>
        </select>
        <select bind:value={filterStatus} class="filter-select">
          <option value="">Status Institusi</option>
          <option value="negeri">Perguruan Tinggi Negeri</option>
          <option value="swasta">Perguruan Tinggi Swasta</option>
        </select>
        <select bind:value={filterAkreditasi} class="filter-select">
          <option value="">Peringkat Akreditasi</option>
          <option value="A">A / Unggul</option>
          <option value="B">B / Baik Sekali</option>
          <option value="C">C / Baik</option>
        </select>
      </div>
    </div>

    <!-- Data Table -->
    <div class="card table-card fade-in-up stagger-2">
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Institusi Pendidikan</th>
              <th>Program Studi</th>
              <th>Jenjang</th>
              <th>Akreditasi</th>
              <th class="text-right">Mahasiswa Aktif</th>
              <th class="text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {#each filteredInstitutions as item}
              <tr class="table-row">
                <td class="font-bold text-primary-800">{item.name}</td>
                <td class="text-neutral-600">{item.studyProgram}</td>
                <td><span class="badge badge-accent">{item.degreeLevel}</span></td>
                <td><span class="badge badge-outline">{item.accreditation}</span></td>
                <td class="text-right text-neutral-600 font-medium">{item.studentCount?.toLocaleString() || 0}</td>
                <td class="text-center">
                  <span class="status-indicator {item.status}">
                    {item.status === 'negeri' ? 'PTN' : 'PTS'}
                  </span>
                </td>
              </tr>
            {:else}
              <tr>
                <td colspan="6" class="empty-state">
                  <div class="py-12">
                    <span class="text-4xl mb-4 block">📭</span>
                    <p class="font-medium text-neutral-900">Data Tidak Ditemukan</p>
                    <p class="text-neutral-500 text-sm mt-1">Coba sesuaikan kata kunci pencarian atau filter Anda.</p>
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
      <div class="table-footer">
        <p class="text-sm text-neutral-500">Menampilkan {filteredInstitutions.length} institusi terdaftar</p>
      </div>
    </div>
  </div>
</section>

<style>
  /* Utilities */
  .relative { position: relative; }
  .z-10 { z-index: 10; }
  .text-center { text-align: center; }
  .text-right { text-align: right !important; }
  .mb-4 { margin-bottom: var(--space-4); }
  .mb-8 { margin-bottom: var(--space-8); }
  .mt-2 { margin-top: var(--space-2); }
  .mt-4 { margin-top: var(--space-4); }
  .mt-6 { margin-top: var(--space-6); }
  .mx-auto { margin-left: auto; margin-right: auto; }
  .max-w-lg { max-width: 32rem; }
  .text-4xl { font-size: 2.25rem; }
  .text-xl { font-size: var(--font-size-xl); }
  .text-sm { font-size: var(--font-size-sm); }
  .font-bold { font-weight: 700; }
  .font-medium { font-weight: 500; }
  .text-neutral-500 { color: var(--neutral-500); }
  .text-neutral-600 { color: var(--neutral-600); }
  .text-neutral-900 { color: var(--neutral-900); }
  .text-primary-800 { color: var(--primary-800); }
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

  /* Map Placeholder */
  .map-placeholder {
    min-height: 340px;
    background: radial-gradient(circle at center, var(--primary-50) 0%, transparent 70%), var(--surface-glass);
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    border: 1px solid var(--primary-100);
  }

  .map-icon-wrap {
    width: 80px;
    height: 80px;
    background: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
    box-shadow: var(--shadow-md);
  }

  /* Filter Card */
  .filter-card {
    padding: var(--space-3);
    display: flex;
    align-items: center;
    gap: var(--space-4);
    background: white;
  }

  .search-box {
    flex: 1;
    position: relative;
    display: flex;
    align-items: center;
  }

  .search-icon {
    position: absolute;
    left: 16px;
    color: var(--neutral-400);
    font-size: 1.25rem;
  }

  .search-input {
    width: 100%;
    padding: var(--space-4) var(--space-4) var(--space-4) 48px;
    border: none;
    font-size: var(--font-size-base);
    font-family: var(--font-family);
    color: var(--neutral-800);
    outline: none;
    background: transparent;
  }

  .search-input::placeholder { color: var(--neutral-400); }

  .filter-group {
    display: flex;
    gap: var(--space-3);
    padding-right: var(--space-3);
  }

  .filter-select {
    padding: var(--space-3) var(--space-8) var(--space-3) var(--space-4);
    border: 1px solid var(--neutral-200);
    border-radius: var(--radius-lg);
    font-size: var(--font-size-sm);
    font-family: var(--font-family);
    font-weight: 500;
    color: var(--neutral-700);
    background-color: var(--neutral-50);
    cursor: pointer;
    outline: none;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    background-size: 16px;
    transition: all var(--transition-fast);
  }

  .filter-select:focus {
    border-color: var(--primary-400);
    background-color: white;
    box-shadow: 0 0 0 3px var(--primary-50);
  }

  /* Table */
  .table-card { padding: 0; }
  .table-responsive { overflow-x: auto; }

  .data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--font-size-sm);
  }

  .data-table thead {
    background: var(--neutral-50);
    border-bottom: 2px solid var(--neutral-200);
  }

  .data-table th {
    padding: var(--space-4) var(--space-6);
    text-align: left;
    font-weight: 700;
    color: var(--neutral-700);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: 0.75rem;
    white-space: nowrap;
  }

  .data-table td {
    padding: var(--space-4) var(--space-6);
    border-bottom: 1px solid var(--neutral-100);
    vertical-align: middle;
  }

  .table-row { transition: background var(--transition-fast); }
  .table-row:hover { background: var(--primary-50); }

  .badge-outline {
    background: transparent;
    border: 1px solid var(--neutral-300);
    color: var(--neutral-700);
  }

  .status-indicator {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 4px 12px;
    border-radius: var(--radius-full);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.05em;
  }

  .status-indicator.negeri { background: #e0f2fe; color: #0369a1; }
  .status-indicator.swasta { background: #fef3c7; color: #92400e; }

  .empty-state { text-align: center; }
  
  .table-footer {
    padding: var(--space-4) var(--space-6);
    background: var(--neutral-50);
    border-top: 1px solid var(--neutral-200);
  }

  @media (max-width: 1024px) {
    .filter-card { flex-direction: column; padding: var(--space-4); align-items: stretch; }
    .search-box { border-bottom: 1px solid var(--neutral-200); margin-bottom: var(--space-3); padding-bottom: var(--space-3); }
    .search-input { padding-left: 36px; }
    .search-icon { left: 4px; }
    .filter-group { padding-right: 0; flex-wrap: wrap; }
    .filter-select { flex: 1; min-width: 140px; }
  }

  @media (max-width: 640px) {
    .filter-group { flex-direction: column; }
    .data-table th, .data-table td { padding: var(--space-3) var(--space-4); }
  }
</style>
