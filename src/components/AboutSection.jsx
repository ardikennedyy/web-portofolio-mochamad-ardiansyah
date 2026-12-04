import React from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  FileText,
  Code,
  ArrowUpRight,
  GraduationCap,
  Briefcase,
  Award,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { portfolioConfig } from "../data/portfolioConfig";

export default function AboutSection() {
  const { personal, education, experience, stats } = portfolioConfig;

  // Physics values for buttery fluid ID Card dragging & swinging
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth spring rotational reaction based on drag offset
  const rotateX = useSpring(useTransform(y, [-100, 100], [20, -20]), {
    stiffness: 250,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-20, 20]), {
    stiffness: 250,
    damping: 18,
  });
  const rotateZ = useSpring(useTransform(x, [-100, 100], [-10, 10]), {
    stiffness: 200,
    damping: 15,
  });

  return (
    <section id="about" className="relative py-24 px-6 max-w-7xl mx-auto space-y-20">
      {/* Section Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          About Me
        </h2>
        {/* Planet / Moon Icon Indicator */}
        <div className="flex items-center justify-center gap-2 pt-1">
          <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
          <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-slate-600 via-slate-400 to-slate-200 shadow-[0_0_10px_rgba(255,255,255,0.4)] relative">
            <div className="absolute top-1 left-1 w-1 h-1 rounded-full bg-slate-700/60" />
          </div>
          <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
        </div>
      </div>

      {/* Main 3-Column Grid: Left Text, Center Fluid Draggable ID Card Lanyard with User Photo, Right Text */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Info Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-4 space-y-6 text-left"
        >
          <span className="text-lg md:text-xl font-bold text-blue-400">
            Hi, I'm
          </span>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">
            {personal.firstName}
            <br />
            {personal.lastName}
          </h3>

          <div className="pt-2">
            <a
              href={personal.resumeLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.7)]"
            >
              <FileText className="w-4 h-4" />
              View Resume
            </a>
          </div>
        </motion.div>

        {/* Center Column: Fluid Draggable Hanging ID Card with Personal Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-4 flex justify-center relative pt-14 pb-6"
        >
          {/* Lanyard Top Anchor Point */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
            {/* Top Anchor Ring */}
            <div className="w-8 h-8 rounded-full border-4 border-slate-400 bg-slate-800 shadow-[0_0_20px_rgba(59,130,246,0.6)] flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
            </div>
            {/* Blue Woven Lanyard Strap */}
            <div className="w-4 h-14 bg-gradient-to-b from-blue-700 via-blue-600 to-indigo-800 shadow-md border-x border-blue-400/50 relative">
              <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:4px_4px] opacity-50" />
            </div>
            {/* Metal Clip Fastener */}
            <div className="w-7 h-4 bg-gradient-to-r from-slate-400 via-slate-100 to-slate-500 rounded-xs shadow-md border border-slate-300" />
          </div>

          {/* Draggable Hanging Card Container with Personal Photo */}
          <motion.div
            drag
            dragConstraints={{ left: -140, right: 140, top: -40, bottom: 100 }}
            dragElastic={0.65}
            dragSnapToOrigin={true}
            style={{ x, y, rotateX, rotateY, rotateZ }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98, cursor: "grabbing" }}
            transition={{ type: "spring", stiffness: 300, damping: 16 }}
            className="relative w-64 md:w-80 h-96 md:h-[26rem] rounded-3xl overflow-hidden glass-card p-2 border-2 border-blue-500/50 group shadow-[0_25px_60px_rgba(11,28,62,0.85)] cursor-grab select-none mt-2 touch-none"
          >
            {/* Top Hole Punch Slot for Lanyard Clip */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 w-10 h-2.5 rounded-full bg-slate-950 border border-slate-700 shadow-inner flex items-center justify-center">
              <div className="w-8 h-1 rounded-full bg-slate-800" />
            </div>

            {/* ID Card Header Bar */}
            <div className="absolute top-7 inset-x-2 z-20 px-4 py-1.5 rounded-t-xl bg-gradient-to-r from-blue-600/90 via-indigo-600/90 to-blue-700/90 backdrop-blur-md flex justify-between items-center text-[10px] font-bold text-white uppercase tracking-wider border-b border-blue-400/30">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                ESA UNGGUL
              </span>
              <span className="font-mono text-blue-200">ID: 2024-UEU</span>
            </div>

            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent pointer-events-none" />

            {/* Base Layer: Personal Photo in Almamater/Jas */}
            <img
              src={personal.avatar}
              alt={personal.name}
              className="w-full h-full object-cover rounded-2xl filter brightness-95 contrast-105 pt-6 pointer-events-none"
            />

            {/* Spider-Man Suit Overlay Layer (Animated Diagonal Clip Sweep) */}
            <div className="spiderman-mask-layer rounded-2xl overflow-hidden inset-2 top-8 pointer-events-none">
              <div className="relative w-full h-full">
                {/* Spider-Man Suit / Mask Canvas Filter Effect */}
                <img
                  src={personal.avatar}
                  alt="Spider-Man Suit"
                  className="w-full h-full object-cover filter saturate-200 contrast-125 hue-rotate-[320deg] drop-shadow-[0_0_15px_#ef4444]"
                />
                {/* Spider Web Graphic & Red/Blue Energy Tint */}
                <div className="absolute inset-0 bg-gradient-to-tr from-red-600/50 via-blue-600/40 to-transparent mix-blend-color-dodge" />
                <div className="absolute inset-0 border-2 border-red-500/60 rounded-2xl shadow-[0_0_25px_rgba(239,68,68,0.8)]" />
                <div className="absolute top-4 right-4 bg-red-600/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-400 shadow-md">
                  SPIDER-MODE
                </div>
              </div>
            </div>

            {/* ID Card Footer Holographic Badge */}
            <div className="absolute bottom-3 inset-x-4 z-30 p-2.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-blue-500/30 flex justify-between items-center pointer-events-none">
              <div>
                <p className="text-xs font-bold text-white leading-tight">
                  {personal.name}
                </p>
                <p className="text-[10px] text-blue-400 font-mono">
                  {personal.role}
                </p>
              </div>
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-cyan-400 opacity-80 animate-pulse shadow-[0_0_10px_#3b82f6]" />
            </div>

            {/* Drag Hint Badge */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] text-blue-300 font-mono font-bold tracking-wider opacity-90 pointer-events-none whitespace-nowrap bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-500/40 shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-yellow-400" />
              Tarik ID Card Ke Segala Arah
            </div>
          </motion.div>
        </motion.div>

        {/* Right Info Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-4 space-y-6 text-left"
        >
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            {personal.aboutDetailed}
          </p>

          <div className="pt-2">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-panel text-slate-200 hover:text-white font-semibold text-sm transition-all border border-blue-500/30 hover:border-blue-400"
            >
              <Code className="w-4 h-4 text-blue-400" />
              View Projects
            </a>
          </div>
        </motion.div>
      </div>

      {/* Education & Experience Scrollable Lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
        {/* Education Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-lg font-bold text-white border-b border-slate-800 pb-3">
            <GraduationCap className="w-5 h-5 text-blue-400" />
            <h3>Education</h3>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-2 custom-scrollbar">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="glass-card p-4 flex items-center gap-4 hover:border-blue-400/50 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-xl flex-shrink-0">
                  {edu.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold text-white truncate">
                    {edu.institution}
                  </h4>
                  <p className="text-xs text-slate-400 truncate">{edu.degree}</p>
                  <span className="text-[10px] font-mono text-blue-400">
                    {edu.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-lg font-bold text-white border-b border-slate-800 pb-3">
            <Briefcase className="w-5 h-5 text-blue-400" />
            <h3>Experience</h3>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-2 custom-scrollbar">
            {experience.map((exp) => (
              <div
                key={exp.id}
                className="glass-card p-4 flex items-center gap-4 hover:border-blue-400/50 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-xl flex-shrink-0">
                  {exp.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold text-white truncate">
                    {exp.institution}
                  </h4>
                  <p className="text-xs text-slate-400 truncate">{exp.role}</p>
                  <span className="text-[10px] font-mono text-blue-400">
                    {exp.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom 2 Glass Stat Cards with Shimmer & Count-Up Animation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 max-w-2xl mx-auto">
        {stats.map((stat) => (
          <motion.div
            key={stat.id}
            whileHover={{ y: -5 }}
            className="glass-card shimmer-card p-6 border border-blue-500/30 relative flex flex-col justify-between h-40 group"
          >
            {/* Top Role: Icon Left, Number Right */}
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                {stat.icon === "code" && <Code className="w-5 h-5" />}
                {stat.icon === "certificate" && <ShieldCheck className="w-5 h-5" />}
                {stat.icon === "trophy" && <Award className="w-5 h-5" />}
              </div>

              <span className="text-4xl font-extrabold text-white tracking-tight font-mono text-glow">
                {stat.count}+
              </span>
            </div>

            {/* Bottom Row: Title, Subtitle, Arrow Right */}
            <div className="flex justify-between items-end pt-4 border-t border-slate-800/80">
              <div>
                <h4 className="text-sm font-bold text-slate-100 tracking-wider">
                  {stat.label}
                </h4>
                <p className="text-xs text-slate-400">{stat.description}</p>
              </div>

              <div className="text-slate-500 group-hover:text-blue-400 transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
