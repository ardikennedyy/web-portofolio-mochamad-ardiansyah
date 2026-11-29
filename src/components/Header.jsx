import { useState } from "react";

const navigation = [
  ["Karya", "#work"],
  ["Tentang saya", "#about"],
  ["Pengalaman", "#experience"],
  ["Keahlian", "#skills"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={`hero-shell${menuOpen ? " menu-open" : ""}`} id="home">
      <div className="wrap topbar">
        <a
          className="brand"
          href="#home"
          aria-label="Beranda Mochamad Ardiansyah"
          onClick={closeMenu}
        >
          <img className="brand-mark" src="/images/github-profile.jpg" alt="" aria-hidden="true" />
          <span>Mochamad Ardiansyah</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>
        <nav
          className={`nav${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Navigasi utama"
          data-lenis-prevent
        >
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Hubungi saya <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
