import React, { useEffect, useRef } from "react";

export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Generate Stars
    const numStars = Math.min(Math.floor((width * height) / 3000), 400);
    const stars = Array.from({ length: numStars }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random(),
      speed: Math.random() * 0.015 + 0.005,
      increasing: Math.random() > 0.5,
    }));

    // Shooting stars
    let shootingStars = [];
    const createShootingStar = () => {
      shootingStars.push({
        x: Math.random() * width * 0.8,
        y: Math.random() * (height * 0.4),
        length: Math.random() * 80 + 40,
        speed: Math.random() * 8 + 6,
        dx: 4,
        dy: 3,
        alpha: 1,
      });
    };

    let shootingStarInterval = setInterval(() => {
      if (Math.random() < 0.6 && shootingStars.length < 3) {
        createShootingStar();
      }
    }, 2500);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep Blue Radial/Vertical Glows
      const topGlow = ctx.createRadialGradient(
        width / 2,
        0,
        50,
        width / 2,
        0,
        width * 0.6
      );
      topGlow.addColorStop(0, "rgba(37, 99, 235, 0.18)");
      topGlow.addColorStop(0.5, "rgba(15, 23, 42, 0.08)");
      topGlow.addColorStop(1, "rgba(3, 7, 18, 0)");
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, width, height);

      const sideGlow = ctx.createRadialGradient(
        0,
        height * 0.4,
        0,
        0,
        height * 0.4,
        width * 0.4
      );
      sideGlow.addColorStop(0, "rgba(29, 78, 216, 0.12)");
      sideGlow.addColorStop(1, "transparent");
      ctx.fillStyle = sideGlow;
      ctx.fillRect(0, 0, width, height);

      // Draw Twinkling Stars
      stars.forEach((star) => {
        if (star.increasing) {
          star.alpha += star.speed;
          if (star.alpha >= 1) star.increasing = false;
        } else {
          star.alpha -= star.speed;
          if (star.alpha <= 0.2) star.increasing = true;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha.toFixed(2)})`;
        ctx.shadowBlur = star.radius > 1.2 ? 6 : 0;
        ctx.shadowColor = "#3b82f6";
        ctx.fill();
      });

      // Draw Shooting Stars
      ctx.shadowBlur = 0;
      shootingStars.forEach((s, index) => {
        const headX = s.x;
        const headY = s.y;
        const tailX = s.x - s.dx * (s.length / 5);
        const tailY = s.y - s.dy * (s.length / 5);

        const gradient = ctx.createLinearGradient(headX, headY, tailX, tailY);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${s.alpha})`);
        gradient.addColorStop(0.3, `rgba(59, 130, 246, ${s.alpha * 0.8})`);
        gradient.addColorStop(1, "rgba(37, 99, 235, 0)");

        ctx.beginPath();
        ctx.moveTo(headX, headY);
        ctx.lineTo(tailX, tailY);
        ctx.lineWidth = 2;
        ctx.strokeStyle = gradient;
        ctx.stroke();

        s.x += s.dx * (s.speed / 3);
        s.y += s.dy * (s.speed / 3);
        s.alpha -= 0.012;

        if (s.alpha <= 0 || s.x > width || s.y > height) {
          shootingStars.splice(index, 1);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      clearInterval(shootingStarInterval);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
