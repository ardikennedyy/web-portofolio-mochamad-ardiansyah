export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div data-reveal>
          <p className="eyebrow">02 / Tentang saya</p>
          <h2 className="section-title">Terus belajar,<br />selalu ingin tahu.</h2>
        </div>
        <div data-reveal>
          <div className="about-profile">
            <img
              className="about-avatar"
              src="/images/github-profile.jpg"
              alt="Foto profil GitHub Mochamad Ardiansyah"
            />
            <div className="about-profile-copy">
              <span>Halo, saya</span>
              <strong>Mochamad Ardiansyah</strong>
              <small>Frontend &amp; UI/UX</small>
            </div>
            <a
              className="about-profile-link"
              href="https://github.com/ardikennedyy"
              target="_blank"
              rel="noreferrer"
              aria-label="Kunjungi profil GitHub Mochamad Ardiansyah"
            >
              ↗
            </a>
          </div>
          <p className="about-statement">
            Saya seorang <em>perancang UI/UX</em> yang juga tertarik pada
            pengembangan antarmuka. Saya suka mengubah ide menjadi pengalaman
            digital yang terasa ringan, intuitif, dan dekat dengan kebutuhan
            pengguna.
          </p>
          <div className="about-details">
            <div className="about-fact"><strong>01</strong>Konsep produk unggulan</div>
            <div className="about-fact"><strong>UI → Kode</strong>Perancang sekaligus pembuat</div>
            <div className="about-fact"><strong>Indonesia</strong>Berkarya dan terus belajar</div>
          </div>
        </div>
      </div>
    </section>
  );
}
