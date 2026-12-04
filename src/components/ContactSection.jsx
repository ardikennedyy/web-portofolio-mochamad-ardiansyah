import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Send,
  User,
  Mail,
  MessageSquare,
  Upload,
  CheckCircle,
  MessageCircle,
} from "lucide-react";
import { createClient } from "@supabase/supabase-js";
import { portfolioConfig } from "../data/portfolioConfig";

// SVG Social Icons
const LinkedinIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

// Initialize Supabase Client if env provided
const supabaseUrl = portfolioConfig.supabaseConfig.url;
const supabaseKey = portfolioConfig.supabaseConfig.anonKey;
const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

// Initial comments start empty as requested
const initialComments = [];

export default function ContactSection() {
  const { socials } = portfolioConfig;

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);

  // Comment Form State
  const [comments, setComments] = useState(initialComments);
  const [commentForm, setCommentForm] = useState({ name: "", comment: "", photo: null });
  const [previewPhoto, setPreviewPhoto] = useState(null);
  const [commentSent, setCommentSent] = useState(false);

  // Load local/Supabase comments on mount
  useEffect(() => {
    if (supabase) {
      supabase
        .from("comments")
        .select("*")
        .order("created_at", { ascending: false })
        .then(({ data, error }) => {
          if (data && data.length > 0) {
            setComments(data);
          }
        });
    } else {
      const saved = localStorage.getItem("portfolio_comments");
      if (saved) {
        try {
          setComments(JSON.parse(saved));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.message) return;
    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      setContactForm({ name: "", email: "", message: "" });
    }, 4000);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Ukuran file maksimal 5MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewPhoto(reader.result);
        setCommentForm((prev) => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentForm.name || !commentForm.comment) return;

    const newComment = {
      id: Date.now(),
      name: commentForm.name,
      comment: commentForm.comment,
      time: "Baru saja",
      avatar: previewPhoto || "/images/profile-jas.jpg",
    };

    if (supabase) {
      await supabase.from("comments").insert([
        {
          name: commentForm.name,
          comment: commentForm.comment,
          avatar: previewPhoto,
        },
      ]);
    }

    const updated = [newComment, ...comments];
    setComments(updated);
    localStorage.setItem("portfolio_comments", JSON.stringify(updated));

    setCommentSent(true);
    setCommentForm({ name: "", comment: "", photo: null });
    setPreviewPhoto(null);

    setTimeout(() => {
      setCommentSent(false);
    }, 4000);
  };

  return (
    <section id="contact" className="relative py-24 px-6 max-w-7xl mx-auto space-y-12">
      {/* Title */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Hubungi Saya
        </h2>
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
          Terbuka untuk kolaborasi proyek baru, diskusi teknologi, atau sekadar menyapa.
        </p>
      </div>

      {/* Two Glass Cards Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Card: Direct Contact Form & Find Me */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 border border-blue-500/30 space-y-6"
        >
          <div>
            <span className="text-xs uppercase tracking-widest font-bold text-blue-400">
              HUBUNGI
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">
              Ada yang mau didiskusikan?
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              Langsung kirim pesan aja ya..!
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4">
            {/* Name Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-blue-400" /> Nama
              </label>
              <input
                type="text"
                required
                placeholder="Masukkan nama Anda"
                value={contactForm.name}
                onChange={(e) =>
                  setContactForm({ ...contactForm, name: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-blue-500/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-400 transition-colors"
              />
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-blue-400" /> Email
              </label>
              <input
                type="email"
                required
                placeholder="Masukkan email Anda"
                value={contactForm.email}
                onChange={(e) =>
                  setContactForm({ ...contactForm, email: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-blue-500/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-400 transition-colors"
              />
            </div>

            {/* Message Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-blue-400" /> Pesan
              </label>
              <textarea
                required
                rows={4}
                placeholder="Tuliskan pesan atau ide Anda..."
                value={contactForm.message}
                onChange={(e) =>
                  setContactForm({ ...contactForm, message: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-blue-500/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-400 transition-colors resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              {contactSent ? (
                <>
                  <CheckCircle className="w-4 h-4 text-white" /> Pesan Terkirim!
                </>
              ) : (
                <>
                  Kirim Pesan <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* FIND ME Cards */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              FIND ME
            </span>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl glass-panel border border-blue-500/30 hover:border-blue-400 flex items-center gap-3 text-white transition-all group"
              >
                <div className="text-blue-400 group-hover:scale-110 transition-transform">
                  <LinkedinIcon />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold">LinkedIn</p>
                  <p className="text-[10px] text-slate-400">Let's Connect</p>
                </div>
              </a>

              <a
                href={socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl glass-panel border border-blue-500/30 hover:border-blue-400 flex items-center gap-3 text-white transition-all group"
              >
                <div className="text-pink-400 group-hover:scale-110 transition-transform">
                  <InstagramIcon />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold">Instagram</p>
                  <p className="text-[10px] text-slate-400">@ardikennedy_</p>
                </div>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Card: Comment Form & Scrollable Real-Time Comments */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 border border-blue-500/30 space-y-6"
        >
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-blue-400">
                DISKUSI & FEEDS
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">Komentar</h3>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-600/20 text-blue-300 border border-blue-500/30 flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5" /> {comments.length} Komentar
            </span>
          </div>

          {/* Comment Form */}
          <form onSubmit={handleCommentSubmit} className="space-y-4">
            <input
              type="text"
              required
              placeholder="Nama Anda"
              value={commentForm.name}
              onChange={(e) =>
                setCommentForm({ ...commentForm, name: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-blue-500/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-400 transition-colors"
            />

            <textarea
              required
              rows={3}
              placeholder="Tuliskan komentar Anda tentang portofolio ini..."
              value={commentForm.comment}
              onChange={(e) =>
                setCommentForm({ ...commentForm, comment: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-blue-500/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-400 transition-colors resize-none"
            />

            {/* Photo Upload & Preview */}
            <div className="flex items-center gap-4">
              <label className="flex-1 px-4 py-2.5 rounded-xl glass-panel border border-blue-500/30 hover:border-blue-400 text-xs font-semibold text-slate-300 flex items-center justify-center gap-2 cursor-pointer transition-colors">
                <Upload className="w-4 h-4 text-blue-400" />
                Choose Profile Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>

              {previewPhoto && (
                <img
                  src={previewPhoto}
                  alt="Preview"
                  className="w-10 h-10 rounded-full object-cover border-2 border-blue-400"
                />
              )}
            </div>
            <p className="text-[10px] text-slate-500 text-right">Max file size: 5MB</p>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              {commentSent ? (
                <>
                  <CheckCircle className="w-4 h-4 text-white" /> Komentar Terkirim!
                </>
              ) : (
                <>
                  Kirim Komentar <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Scrollable Comments List */}
          <div className="pt-4 border-t border-slate-800 space-y-3 max-h-72 overflow-y-auto pr-2 custom-scrollbar">
            {comments.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">
                Belum ada komentar. Jadilah yang pertama memberikan masukan!
              </p>
            ) : (
              comments.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-950/60 p-4 rounded-xl border border-blue-500/20 flex gap-3 text-left"
                >
                  <img
                    src={item.avatar || "/images/profile-jas.jpg"}
                    alt={item.name}
                    className="w-9 h-9 rounded-full object-cover border border-blue-400/50 flex-shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-white truncate">
                        {item.name}
                      </h4>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {item.comment}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
