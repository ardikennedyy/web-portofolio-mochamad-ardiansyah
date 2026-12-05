import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Briefcase, Folder, House, Mail, UserRound } from "lucide-react";

const navItems = [
  { id: "home", label: "Home", icon: House },
  { id: "about", label: "About", icon: UserRound },
  { id: "services", label: "Layanan", icon: Briefcase },
  { id: "portfolio", label: "Portfolio", icon: Folder },
  { id: "contact", label: "Contact", icon: Mail },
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
      setActiveSection(id);
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="portfolio-nav-header">
      <nav className="portfolio-nav" aria-label="Navigasi utama">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              type="button"
              aria-label={item.label}
              aria-current={isActive ? "location" : undefined}
              className={`portfolio-nav-item${isActive ? " is-active" : ""}`}
            >
              {isActive && (
                <motion.div
                  layoutId="activePillRoot"
                  aria-hidden="true"
                  className="portfolio-nav-active-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}

              {isActive && (
                <motion.div
                  layoutId="chatBubbleRoot"
                  aria-hidden="true"
                  className="portfolio-nav-bubble"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                >
                  <div className="flex items-center gap-0.5">
                    <span className="w-1 h-1 bg-white rounded-full animate-ping" />
                    <span className="w-1 h-1 bg-white rounded-full" />
                  </div>
                  <div className="portfolio-nav-bubble-tail" />
                </motion.div>
              )}

              <span className="portfolio-nav-label">{item.label}</span>
              <Icon className="portfolio-nav-icon" aria-hidden="true" size={14} strokeWidth={2} />
            </button>
          );
        })}
      </nav>
    </header>
  );
}
