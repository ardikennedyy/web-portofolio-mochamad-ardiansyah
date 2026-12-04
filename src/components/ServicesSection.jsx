import React from "react";
import { motion } from "framer-motion";
import { Palette, Code, Smartphone, Compass, Layers, Sparkles } from "lucide-react";

const services = [
  {
    id: 1,
    title: "UI/UX Design & Prototyping",
    description: "Merancang antarmuka produk digital yang bersih, intuitif, dan manusiawi dengan Figma, wireframing, serta prototipe interaktif.",
    icon: Palette,
    tags: ["Figma", "User Flow", "Design System"],
  },
  {
    id: 2,
    title: "Frontend Web Development",
    description: "Mengubah ide dan desain visual menjadi situs web yang cepat, responsif, modern, serta kaya animasi halus menggunakan React & Tailwind.",
    icon: Code,
    tags: ["React", "Tailwind CSS", "Vite"],
  },
  {
    id: 3,
    title: "Mobile App Development",
    description: "Eksplorasi pembuatan aplikasi Android/iOS dengan tampilan antarmuka yang konsisten dan fungsional berbasis Flutter.",
    icon: Smartphone,
    tags: ["Flutter", "Dart", "Mobile UI"],
  },
  {
    id: 4,
    title: "Product Strategy & Wireframing",
    description: "Menyusun arsitektur informasi dan struktur alur pengguna agar produk tidak hanya indah dilihat tetapi juga bermakna dan mudah digunakan.",
    icon: Compass,
    tags: ["UX Research", "Wireframes", "Usability"],
  },
];

const workflow = [
  { step: "01", title: "Pahami & Analisis", desc: "Memahami kebutuhan pengguna dan menentukan tujuan utama produk." },
  { step: "02", title: "Rancang & Wireframe", desc: "Membuat struktur alur tampilan dan sketsa antarmuka." },
  { step: "03", title: "Prototipe Interaktif", desc: "Mewujudkan visual berstandar tinggi dengan pengujian interaksi." },
  { step: "04", title: "Implementasi Kode", desc: "Mengembangkan antarmuka menjadi kode siap rilis yang responsif." },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-20 px-6 max-w-7xl mx-auto space-y-16">
      {/* Services Section Header */}
      <div className="text-center space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-blue-400">
          LAYANAN & KEAHLIAN
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Bidang Fokus & Solusi
        </h2>
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
          Mengkombinasikan pemikiran desain berfokus pengguna dengan kemampuan teknis frontend & mobile.
        </p>
      </div>

      {/* Services 4-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((srv) => {
          const Icon = srv.icon;
          return (
            <motion.div
              key={srv.id}
              whileHover={{ y: -6 }}
              className="glass-card p-6 border border-blue-500/30 flex flex-col justify-between group hover:border-blue-400 space-y-4"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-md">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  {srv.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {srv.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                {srv.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Workflow Timeline Cards */}
      <div className="pt-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-indigo-400 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" /> ALUR KERJA
          </span>
          <h3 className="text-2xl md:text-3xl font-bold text-white">
            Bagaimana Saya Bekerja
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workflow.map((item) => (
            <div
              key={item.step}
              className="glass-card p-5 border border-blue-500/20 hover:border-blue-400/60 transition-all space-y-2"
            >
              <span className="text-2xl font-black font-mono text-blue-500/60 block">
                {item.step}
              </span>
              <h4 className="text-sm font-bold text-white">{item.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
