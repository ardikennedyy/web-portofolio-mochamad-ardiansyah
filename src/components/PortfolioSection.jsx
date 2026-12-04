import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  ShieldCheck,
  Cpu,
  ExternalLink,
  X,
  Maximize2,
  Database,
  Code,
  Layout,
  Smartphone,
  Server,
  Cloud,
  Palette,
  Layers,
} from "lucide-react";
import { portfolioConfig } from "../data/portfolioConfig";

// SVG GitHub Icon
const GithubIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const tabs = [
  { id: "projects", label: "Projects", icon: Briefcase },
  { id: "certificates", label: "Certificates", icon: ShieldCheck },
  { id: "techstack", label: "Tech Stack", icon: Cpu },
];

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState("projects");
  const [lightboxImage, setLightboxImage] = useState(null);

  const { projects, certificates, techStack } = portfolioConfig;

  const renderTechIcon = (iconName) => {
    switch (iconName) {
      case "atom":
      case "code":
        return <Code className="w-6 h-6 text-blue-400" />;
      case "palette":
        return <Palette className="w-6 h-6 text-cyan-400" />;
      case "smartphone":
        return <Smartphone className="w-6 h-6 text-indigo-400" />;
      case "figma":
        return <Layers className="w-6 h-6 text-purple-400" />;
      case "server":
        return <Server className="w-6 h-6 text-green-400" />;
      case "database":
        return <Database className="w-6 h-6 text-emerald-400" />;
      case "layout":
        return <Layout className="w-6 h-6 text-violet-400" />;
      case "cloud":
        return <Cloud className="w-6 h-6 text-sky-400" />;
      default:
        return <Code className="w-6 h-6 text-blue-400" />;
    }
  };

  return (
    <section id="portfolio" className="relative py-24 px-6 max-w-7xl mx-auto space-y-12">
      {/* Title */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Portofolio
        </h2>
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
          Kumpulan hasil karya, sertifikasi profesional, dan keahlian teknologi.
        </p>
      </div>

      {/* Glass Tab Navigation Bar */}
      <div className="flex justify-center">
        <div className="glass-pill p-1.5 rounded-2xl flex flex-wrap justify-center gap-1.5 border border-blue-500/30">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
                  isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePortfolioTabRoot"
                    className="absolute inset-0 bg-blue-600 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.6)]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content Panels */}
      <div className="pt-4">
        <AnimatePresence mode="wait">
          {/* Projects Tab */}
          {activeTab === "projects" && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            >
              {projects.map((item) => (
                <div
                  key={item.id}
                  className="glass-card overflow-hidden group flex flex-col justify-between border border-blue-500/30 hover:border-blue-400"
                >
                  <div>
                    {/* Card Thumbnail */}
                    <div className="relative h-52 overflow-hidden bg-slate-900">
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          objectFit: "cover",
                          objectPosition: item.title.includes("FinPay") ? "top center" : "center",
                        }}
                        className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    </div>

                    {/* Card Body */}
                    <div className="p-6 space-y-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-blue-600/20 text-blue-300 border border-blue-500/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Links */}
                  <div className="p-6 pt-0 flex items-center gap-3">
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-md"
                    >
                      Demo <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-lg glass-panel text-slate-300 hover:text-white border border-blue-500/30 hover:border-blue-400 transition-colors"
                      title="GitHub Repository"
                    >
                      <GithubIcon />
                    </a>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Certificates Tab */}
          {activeTab === "certificates" && (
            <motion.div
              key="certificates"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto"
            >
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  onClick={() => setLightboxImage(cert)}
                  className="glass-card p-4 group cursor-pointer border border-blue-500/30 hover:border-blue-400 space-y-3"
                >
                  <div className="relative h-56 rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Maximize2 className="w-8 h-8 text-white drop-shadow-md" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                      {cert.title}
                    </h3>
                    <div className="flex justify-between items-center text-xs text-slate-400 mt-1">
                      <span>{cert.issuer}</span>
                      <span className="font-mono text-blue-400">{cert.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Tech Stack Tab */}
          {activeTab === "techstack" && (
            <motion.div
              key="techstack"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
            >
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="glass-card p-5 flex flex-col items-center justify-center gap-3 text-center border border-blue-500/20 hover:border-blue-400 hover:-translate-y-1 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-900/80 border border-blue-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {renderTechIcon(tech.icon)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                      {tech.name}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {tech.category}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full glass-card p-4 border border-blue-500/40 space-y-4"
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/80 text-white hover:bg-blue-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="w-full max-h-[80vh] object-contain rounded-xl"
              />

              <div className="text-center space-y-1">
                <h3 className="text-xl font-bold text-white">{lightboxImage.title}</h3>
                <p className="text-xs text-slate-400">
                  {lightboxImage.issuer} — {lightboxImage.year}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
