export default function Contact() {
  return (
    <section className="wrap section contact-wrap" id="contact">
      <div className="contact-panel" data-reveal>
        <div className="contact-intro">
          <div className="contact-profile">
            <img src="/images/github-profile.jpg" alt="" />
            <span>
              <strong>Mochamad Ardiansyah</strong>
              <small>Frontend &amp; UI/UX</small>
            </span>
          </div>
          <p className="eyebrow">Terbuka untuk kolaborasi</p>
          <h2>Ada ide?<br />Yuk, ngobrol.</h2>
          <p>Saya terbuka untuk proyek baru, kolaborasi, atau sekadar bertukar pikiran.</p>
        </div>
        <nav className="contact-actions" aria-label="Pilihan kontak">
          <p className="contact-list-label">Hubungi langsung</p>
          <a
            className="contact-option contact-option-primary"
            href="https://wa.me/6285771558893"
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-option-copy">
              <span>WhatsApp</span>
              <strong>0857 7155 8893</strong>
            </span>
            <span className="contact-option-arrow" aria-hidden="true">↗</span>
          </a>
          <a
            className="contact-option"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=ardiijpg7%40gmail.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Tulis email ke ardiijpg7@gmail.com di Gmail"
          >
            <span className="contact-option-copy">
              <span>Email</span>
              <strong>ardiijpg7@gmail.com</strong>
            </span>
            <span className="contact-option-arrow" aria-hidden="true">↗</span>
          </a>
          <a
            className="contact-option"
            href="https://www.instagram.com/ardikennedy_/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-option-copy">
              <span>Instagram</span>
              <strong>@ardikennedy_</strong>
            </span>
            <span className="contact-option-arrow" aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </section>
  );
}
