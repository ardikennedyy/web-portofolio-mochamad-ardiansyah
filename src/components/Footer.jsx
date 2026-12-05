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
    </footer>
  );
}
