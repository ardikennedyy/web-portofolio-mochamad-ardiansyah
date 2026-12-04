import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  ArrowRight,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Heart,
  Music,
  Volume2,
  VolumeX,
} from "lucide-react";
import { portfolioConfig } from "../data/portfolioConfig";

// SVG Icons for Socials
const GithubIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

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

export default function HeroSection() {
  const { personal, socials, spotify } = portfolioConfig;

  // Typewriter effect state
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Spotify player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const audioRef = useRef(null);

  // Typewriter Logic
  useEffect(() => {
    const roles = personal.typedRoles;
    const targetText = roles[currentRoleIndex];

    let typingTimeout;

    if (!isDeleting && displayedText.length < targetText.length) {
      typingTimeout = setTimeout(() => {
        setDisplayedText(targetText.slice(0, displayedText.length + 1));
      }, 100);
    } else if (!isDeleting && displayedText.length === targetText.length) {
      typingTimeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && displayedText.length > 0) {
      typingTimeout = setTimeout(() => {
        setDisplayedText(targetText.slice(0, displayedText.length - 1));
      }, 50);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(typingTimeout);
  }, [displayedText, isDeleting, currentRoleIndex, personal.typedRoles]);

  const currentTrack = spotify.tracks[activeTrackIndex];

  // Audio Playback effect
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    audioRef.current = new Audio(currentTrack.previewUrl);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    if (isPlaying) {
      audioRef.current.play().catch((err) => console.log("Audio play error:", err));
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [activeTrackIndex]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Audio play error:", err));
    }
  };

  const handleSelectTrack = (idx) => {
    setActiveTrackIndex(idx);
    setIsPlaying(true);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center px-6"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headline & Expanded Hero Copy */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
            <span className="text-blue-500 drop-shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              Turning Ideas
            </span>{" "}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
              Into Reality
            </span>
          </h1>

          {/* Typewriter Role */}
          <div className="flex items-center text-xl md:text-2xl font-semibold text-blue-400 font-mono h-8">
            <span className="text-slate-400 mr-2">&gt;</span>
            <span>{displayedText}</span>
            <span className="animate-pulse ml-0.5 text-blue-400 font-bold">|</span>
          </div>

          {/* Expanded Bio Description */}
          <p className="text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
            {personal.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#portfolio"
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center gap-2 transition-all shadow-[0_0_25px_rgba(37,99,235,0.4)] hover:shadow-[0_0_35px_rgba(37,99,235,0.7)] hover:-translate-y-0.5"
            >
              Project
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="px-6 py-3.5 rounded-xl glass-panel hover:bg-slate-800/80 text-slate-200 hover:text-white font-semibold text-sm flex items-center gap-2 transition-all border border-blue-500/30 hover:-translate-y-0.5"
            >
              Contact Me
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* FIND ME Social Links */}
          <div className="pt-6 space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-slate-400">
              FIND ME
            </span>
            <div className="flex items-center gap-3">
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-xl glass-panel flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-400 transition-all hover:scale-105"
                aria-label="GitHub"
              >
                <GithubIcon />
              </a>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-xl glass-panel flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-400 transition-all hover:scale-105"
                aria-label="LinkedIn"
              >
                <LinkedinIcon />
              </a>

              <a
                href={socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-xl glass-panel flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-400 transition-all hover:scale-105"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Playable Spotify Music Player Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="glass-card p-6 border border-blue-500/30 relative overflow-hidden group shadow-[0_0_35px_rgba(11,28,62,0.6)]">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-green-400 tracking-wider uppercase mb-1">
                  <Music className="w-3.5 h-3.5 animate-bounce" />
                  <span>SPOTIFY PLAYER (PLAYABLE)</span>
                </div>
                <h3 className="text-xl font-bold text-white">{spotify.playlistName}</h3>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-500/10 text-green-400 border border-green-500/30">
                {isPlaying ? "Playing ♫" : "Preview"}
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-5 leading-relaxed">
              {spotify.description}
            </p>

            {/* Currently Playing Card */}
            <div className="bg-slate-950/80 rounded-xl p-4 border border-blue-500/20 mb-5 space-y-4">
              <div className="flex items-center gap-4">
                {/* 2x2 Album Artwork Grid with Equalizer Pulse when Playing */}
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-br from-blue-600 via-indigo-600 to-slate-900 grid grid-cols-2 p-1 gap-0.5 shadow-md flex-shrink-0 relative overflow-hidden ${isPlaying ? "ring-2 ring-green-400" : ""}`}>
                  <div className="bg-blue-400/30 rounded-xs" />
                  <div className="bg-indigo-400/40 rounded-xs" />
                  <div className="bg-cyan-400/40 rounded-xs" />
                  <div className="bg-slate-600/50 rounded-xs" />

                  {/* Equalizer Wave bars overlay when playing */}
                  {isPlaying && (
                    <div className="absolute inset-x-1 bottom-1 flex items-end justify-center gap-0.5 h-6 bg-slate-950/60 backdrop-blur-xs px-1">
                      <span className="w-1 bg-green-400 animate-[bounce_0.6s_infinite]" style={{ height: "80%" }} />
                      <span className="w-1 bg-green-400 animate-[bounce_0.4s_infinite]" style={{ height: "100%" }} />
                      <span className="w-1 bg-green-400 animate-[bounce_0.5s_infinite]" style={{ height: "60%" }} />
                      <span className="w-1 bg-green-400 animate-[bounce_0.7s_infinite]" style={{ height: "90%" }} />
                    </div>
                  )}
                </div>

                {/* Track Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-white truncate">
                    {currentTrack.title}
                  </h4>
                  <p className="text-xs text-slate-400 truncate">
                    {currentTrack.artist}
                  </p>
                  <span className="text-[10px] font-mono text-blue-400 mt-1 block">
                    {isPlaying ? "● Playing audio preview..." : currentTrack.duration}
                  </span>
                </div>

                {/* Save on Spotify Heart Button */}
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className={`p-2 rounded-full transition-colors ${
                    isSaved ? "text-green-400 bg-green-500/10" : "text-slate-400 hover:text-white"
                  }`}
                  title="Save on Spotify"
                >
                  <Heart className={`w-4 h-4 ${isSaved ? "fill-green-400" : ""}`} />
                </button>
              </div>

              {/* Player Controls */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                <button
                  onClick={() =>
                    handleSelectTrack(
                      activeTrackIndex === 0
                        ? spotify.tracks.length - 1
                        : activeTrackIndex - 1
                    )
                  }
                  className="text-slate-400 hover:text-white transition-colors"
                  title="Previous Track"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  onClick={togglePlay}
                  className="w-11 h-11 rounded-full bg-white text-slate-950 flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 fill-slate-950" />
                  ) : (
                    <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                  )}
                </button>

                <button
                  onClick={() =>
                    handleSelectTrack((activeTrackIndex + 1) % spotify.tracks.length)
                  }
                  className="text-slate-400 hover:text-white transition-colors"
                  title="Next Track"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Track List */}
            <div className="space-y-2">
              {spotify.tracks.map((track, idx) => {
                const isSelected = idx === activeTrackIndex;
                return (
                  <div
                    key={track.id}
                    onClick={() => handleSelectTrack(idx)}
                    className={`flex items-center justify-between p-2.5 rounded-lg text-xs cursor-pointer transition-all ${
                      isSelected
                        ? "bg-blue-600/20 text-white border border-blue-500/40"
                        : "hover:bg-slate-800/50 text-slate-400"
                    }`}
                  >
                    <div className="flex items-center gap-3 truncate">
                      <span className="font-mono text-slate-400 w-5">
                        {track.number}
                      </span>
                      <div className="truncate">
                        <p className={`font-semibold truncate ${isSelected ? "text-blue-400" : "text-slate-200"}`}>
                          {track.title}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate">
                          {track.artist}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-slate-400 ml-2">
                      {track.duration}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
