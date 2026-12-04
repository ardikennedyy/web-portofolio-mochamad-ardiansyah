<<<<<<< HEAD
import React from "react";
import { portfolioConfig } from "../data/portfolioConfig";

export default function Footer() {
  const { personal } = portfolioConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 py-8 px-6 border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div>
          <p>© {currentYear} {personal.name}. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-6 font-semibold">
          <a href="#home" className="hover:text-blue-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
          <a href="#portfolio" className="hover:text-blue-400 transition-colors">Portfolio</a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
        </div>
      </div>
=======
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
>>>>>>> 5e4e8a9f727329bf57e998ef6766ace0e505d938
    </footer>
  );
}
