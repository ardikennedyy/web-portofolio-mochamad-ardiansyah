import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const lightningCanvasRef = useRef(null);

  // Progress Counter (0% to 100% over ~3.8 seconds)
  useEffect(() => {
    const startTime = Date.now();
    const duration = 3600; // ms

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.min(
        100,
        Math.floor((elapsed / duration) * 100)
      );
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 600);
        }, 300);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Electric Lightning Animation Canvas
  useEffect(() => {
    const canvas = lightningCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const createLightningBolt = (startX, startY, endX, endY, displacement) => {
      if (displacement < 3) {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        return;
      }
      const midX = (startX + endX) / 2 + (Math.random() - 0.5) * displacement;
      const midY = (startY + endY) / 2 + (Math.random() - 0.5) * displacement;
      createLightningBolt(startX, startY, midX, midY, displacement / 2);
      createLightningBolt(midX, midY, endX, endY, displacement / 2);
    };

    const drawLightning = () => {
      ctx.clearRect(0, 0, width, height);

      // Random electric lightning trigger
      if (Math.random() < 0.75) {
        const startX = 0;
        const startY = height * 0.4 + (Math.random() - 0.5) * height * 0.4;
        const endX = width * 0.5 + (Math.random() - 0.5) * 100;
        const endY = height * 0.5 + (Math.random() - 0.5) * 100;

        ctx.strokeStyle = "rgba(147, 197, 253, 0.9)";
        ctx.lineWidth = 2.5;
        ctx.shadowBlur = 20;
        ctx.shadowColor = "#3b82f6";

        createLightningBolt(startX, startY, endX, endY, 80);

        // Sub branch
        if (Math.random() < 0.5) {
          ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
          ctx.lineWidth = 1.2;
          createLightningBolt(
            startX,
            startY + 50,
            endX * 0.7,
            endY + 60,
            50
          );
        }
      }

      animId = requestAnimationFrame(drawLightning);
    };

    drawLightning();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col justify-between items-center bg-slate-950 px-6 py-10 overflow-hidden select-none"
        >
          {/* Background Stars & Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-slate-950 pointer-events-none" />

          {/* Electric Lightning Canvas */}
          <canvas
            ref={lightningCanvasRef}
            className="absolute inset-0 pointer-events-none lightning-effect"
          />

          {/* Top Filler */}
          <div />

          {/* Center Title Content */}
          <div className="relative z-10 text-center space-y-3">
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-xl md:text-3xl font-bold tracking-wider text-slate-100"
            >
              Welcome To My
            </motion.p>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400 drop-shadow-[0_0_35px_rgba(37,99,235,0.6)]"
            >
              Portofolio Website
            </motion.h1>
          </div>

          {/* Bottom Progress Bar */}
          <div className="relative z-10 w-full max-w-xl space-y-2">
            <div className="flex justify-between items-center text-xs md:text-sm font-semibold tracking-wider text-slate-300">
              <span className="uppercase text-blue-400">Loading</span>
              <span className="font-mono text-white">{progress}%</span>
            </div>

            {/* Thin White Progress Bar */}
            <div className="w-full h-1 md:h-1.5 bg-slate-800/80 rounded-full overflow-hidden p-[1px] border border-blue-500/20">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-600 via-blue-400 to-white rounded-full shadow-[0_0_15px_#3b82f6]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
