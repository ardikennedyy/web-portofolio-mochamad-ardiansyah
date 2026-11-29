import { useEffect } from "react";
import Lenis from "lenis";

export default function ScrollEffects() {
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis;
    let observer;

    function applyMotionPreference() {
      lenis?.destroy();
      observer?.disconnect();
      lenis = undefined;
      observer = undefined;
      document.documentElement.classList.remove("motion-ready");

      if (motionPreference.matches) return;

      lenis = new Lenis({
        anchors: true,
        autoRaf: true,
        duration: 1.05,
        smoothWheel: true,
        wheelMultiplier: 0.9,
      });

      if (!("IntersectionObserver" in window)) return;

      document.documentElement.classList.add("motion-ready");
      observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

      document.querySelectorAll("[data-reveal]").forEach((element) => {
        observer.observe(element);
      });
    }

    applyMotionPreference();
    motionPreference.addEventListener("change", applyMotionPreference);

    return () => {
      motionPreference.removeEventListener("change", applyMotionPreference);
      observer?.disconnect();
      document.documentElement.classList.remove("motion-ready");
      lenis?.destroy();
    };
  }, []);

  return null;
}
