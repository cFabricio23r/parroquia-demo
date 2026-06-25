"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Re-creates the small client behaviors the prototype had in partials.js and
 * its per-page scripts. Runs again on every route change so freshly mounted
 * page markup gets wired up.
 */
export default function SiteBehaviors() {
  const pathname = usePathname();

  useEffect(() => {
    // ---- Reveal on scroll (IntersectionObserver + safety net) ----
    document.documentElement.classList.add("anim");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll<HTMLElement>(".reveal:not(.in)").forEach((el, i) => {
      el.style.transitionDelay = Math.min(i, 4) * 0.05 + "s";
      io.observe(el);
    });
    const safety = window.setTimeout(
      () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in")),
      1400
    );

    // ---- Chip filters (sectores / grupos / eventos) ----
    const chips = Array.from(document.querySelectorAll<HTMLElement>(".chip"));
    const onChip = (chip: HTMLElement) => () => {
      chips.forEach((x) => x.classList.remove("active"));
      chip.classList.add("active");
    };
    const chipBindings = chips.map((c) => {
      const h = onChip(c);
      c.addEventListener("click", h);
      return [c, h] as const;
    });

    // ---- Radio play / pause (index + radio pages) ----
    const playBtn = document.getElementById("playBtn");
    const eq = document.getElementById("eq");
    const icon = document.getElementById("playIcon");
    let playing = true;
    const onPlay = () => {
      playing = !playing;
      eq?.classList.toggle("paused", !playing);
      if (icon) {
        icon.innerHTML = playing
          ? '<path d="M8 5v14l11-7z"/>'
          : '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>';
      } else if (playBtn) {
        playBtn.textContent = playing ? "▶ Escuchar en vivo" : "⏸ En pausa";
      }
    };
    if (playBtn && eq) playBtn.addEventListener("click", onPlay);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
      chipBindings.forEach(([c, h]) => c.removeEventListener("click", h));
      if (playBtn && eq) playBtn.removeEventListener("click", onPlay);
    };
  }, [pathname]);

  return null;
}
