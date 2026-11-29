export default function Footer() {
  return (
    <footer className="wrap footer">
      <span className="footer-credit">
        © {new Date().getFullYear()} Mochamad Ardiansyah.
      </span>
      <nav className="footer-links" aria-label="Tautan footer">
        <a href="https://github.com/ardikennedyy" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href="https://www.instagram.com/ardikennedy_/" target="_blank" rel="noreferrer">Instagram ↗</a>
        <a href="#home">Kembali ke atas ↑</a>
      </nav>
    </footer>
  );
}
