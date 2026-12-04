import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Layanan" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-5 inset-x-0 z-40 flex justify-center px-4">
      <nav className="glass-pill px-3 py-2 rounded-full flex items-center gap-1 md:gap-2 shadow-[0_0_25px_rgba(37,99,235,0.25)] border border-blue-500/30">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors duration-300 ${
                isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {/* Active Background Pill */}
              {isActive && (
                <motion.div
                  layoutId="activePillRoot"
                  className="absolute inset-0 bg-blue-600/90 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.6)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}

              {/* Chat Bubble Icon Badge Floating Above Active Item */}
              {isActive && (
                <motion.div
                  layoutId="chatBubbleRoot"
                  className="absolute -top-7 left-1/2 -translate-x-1/2 flex items-center justify-center text-white bg-blue-500 px-1.5 py-0.5 rounded-md shadow-[0_0_10px_#3b82f6]"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                >
                  <div className="flex items-center gap-0.5">
                    <span className="w-1 h-1 bg-white rounded-full animate-ping" />
                    <span className="w-1 h-1 bg-white rounded-full" />
                  </div>
                  {/* Triangle Arrow below chat bubble */}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-x-4 border-x-transparent border-t-4 border-t-blue-500" />
                </motion.div>
              )}

              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
