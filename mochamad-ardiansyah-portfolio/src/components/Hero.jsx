function PhonePreview({ variant }) {
  if (variant === "discover") {
    return (
      <div className="phone phone-back" aria-hidden="true">
        <div className="phone-screen">
          <div className="phone-status"><span>9:41</span><span>● ● ●</span></div>
          <p className="phone-greeting">Selamat pagi, Ardi</p>
          <p className="phone-title">Temukan kopi<br />favoritmu.</p>
          <div className="phone-search">⌕ &nbsp; Cari kedai kopi terdekat</div>
          <div className="phone-feature-image"><span>Ruang Seduh</span></div>
          <div className="phone-row">
            <div className="phone-mini">Kedai populer<b>Lihat tempat →</b></div>
            <div className="phone-mini">Favoritmu<b>4 kedai</b></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="phone phone-front phone-finpay" aria-hidden="true">
      <div className="phone-screen phone-finpay-screen">
        <div className="phone-status"><span>9:41</span><span>● ● ●</span></div>
        <div className="phone-finpay-header">
          <span className="phone-finpay-brand">FinPay</span>
          <span className="phone-finpay-avatar">F</span>
        </div>
        <p className="phone-finpay-greeting">Keuanganmu dalam satu tampilan</p>
        <div className="phone-finpay-balance">
          <small>SALDO TERSEDIA</small>
          <strong>••••••••</strong>
          <span>Ketuk untuk melihat saldo</span>
        </div>
        <div className="phone-finpay-actions">
          <div><i>＋</i><span>Isi saldo</span></div>
          <div><i>⇄</i><span>Transfer</span></div>
          <div><i>▦</i><span>Bayar QRIS</span></div>
        </div>
        <div className="phone-finpay-insight">
          <small>BULAN INI</small>
          <strong>Ringkasan keuangan</strong>
          <div className="phone-finpay-bar" />
          <div className="phone-finpay-bar short" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero-shell">
      <div className="wrap hero" aria-labelledby="hero-title">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">Perancang UI/UX · Pengembang antarmuka</p>
          <h1 id="hero-title">
            Saya merancang produk digital yang{" "}
            <em>jelas, bermanfaat, dan manusiawi.</em>
          </h1>
          <p className="hero-description">
            Halo, saya Ardiansyah. Saya merancang pengalaman digital yang
            sederhana dan bermakna—dengan memahami kebutuhan orang di balik
            setiap layar.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#work">
              Lihat karya saya <span aria-hidden="true">↗</span>
            </a>
            <a
              className="button button-outline"
              href="https://github.com/ardikennedyy"
              target="_blank"
              rel="noreferrer"
            >
              Profil GitHub
            </a>
          </div>
          <div className="hero-social" aria-label="Profil media sosial">
            <a href="https://github.com/ardikennedyy" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.instagram.com/ardikennedy_/" target="_blank" rel="noreferrer">Instagram ↗</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Pratinjau aplikasi Becek dan FinPay" data-reveal>
          <div className="visual-glow" aria-hidden="true" />
          <PhonePreview variant="discover" />
          <PhonePreview variant="finpay" />
          <div className="visual-caption">
            <strong>Dirancang dengan perhatian</strong>
            Memahami pengguna dan kebutuhannya
          </div>
        </div>
      </div>
    </section>
  );
}
