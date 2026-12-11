import { useState } from 'react'
import { EditorialHero } from '@/components/home/EditorialHero'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <main>
        <EditorialHero menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((open) => !open)} onNavigate={closeMenu} />

        <section id="karya" className="projects-section" aria-labelledby="projects-title">
          <div className="section-heading">
            <p className="kicker">Pilihan karya</p>
            <h2 id="projects-title">Proyek dibaca lewat material, cahaya, dan keseharian.</h2>
          </div>
          <div className="project-layout">
            <article className="project-feature">
              <div className="project-image placeholder-image" role="img" aria-label="Placeholder proyek unggulan">
                <span>Proyek unggulan</span>
                <small>Aset dan detail proyek diperlukan</small>
              </div>
              <div className="project-meta">
                <p>Residential Architecture</p>
                <h3>[Judul proyek]</h3>
                <span>[Lokasi] / [Tahun]</span>
              </div>
            </article>
            <div className="project-note">
              <p className="large-copy">Setiap proyek akan memuat konteks, proses desain, galeri, serta virtual tour 360° bila asetnya tersedia.</p>
              <a className="text-link" href="#kontak">Tanyakan ketersediaan portfolio</a>
            </div>
          </div>
        </section>

        <section id="profil" className="profile-section" aria-labelledby="profile-title">
          <p className="section-index">01</p>
          <div>
            <p className="kicker">Profil praktik</p>
            <h2 id="profile-title">Desain dimulai dari kondisi tapak dan orang yang akan menggunakannya.</h2>
          </div>
          <p className="profile-copy">Informasi biografi, pengalaman, pendidikan, dan spesialisasi arsitek akan ditampilkan di halaman profil setelah konten profesional disediakan.</p>
        </section>

        <section className="expertise-section" aria-labelledby="expertise-title">
          <div className="expertise-image placeholder-image" role="img" aria-label="Placeholder studi material arsitektur">
            <span>Studi material</span>
          </div>
          <div className="expertise-copy">
            <p className="kicker">Cara bekerja</p>
            <h2 id="expertise-title">Dari skala tapak sampai detail yang disentuh setiap hari.</h2>
            <ul>
              <li>Konsep ruang dan studi massa</li>
              <li>Pengembangan arsitektur dan interior</li>
              <li>Visualisasi untuk memahami suasana ruang</li>
            </ul>
          </div>
        </section>

        <section id="layanan" className="services-section" aria-labelledby="services-title">
          <div className="section-heading services-heading">
            <p className="kicker">Layanan</p>
            <h2 id="services-title">Ruang lingkup kerja disusun sesuai kebutuhan proyek.</h2>
          </div>
          <ol className="service-list">
            <li><span>01</span> Architectural design</li>
            <li><span>02</span> Interior design</li>
            <li><span>03</span> 3D modeling and rendering</li>
            <li><span>04</span> Renovation and consultation</li>
          </ol>
        </section>

        <section id="kontak" className="contact-section" aria-labelledby="contact-title">
          <p className="kicker">Kolaborasi</p>
          <h2 id="contact-title">Punya ruang yang ingin dirancang?</h2>
          <p>Kontak profesional akan ditambahkan saat detail komunikasi tersedia.</p>
          <a className="button button-light" href="mailto:hello@example.com">Hubungi melalui email</a>
        </section>
      </main>

      <footer className="site-footer">
        <p>SELDA ARCHITECTURE</p>
        <p>Portfolio frontend, konten proyek sedang disiapkan.</p>
      </footer>
    </>
  )
}

export default App
