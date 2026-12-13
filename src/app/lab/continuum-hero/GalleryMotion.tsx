"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function GalleryMotion({ children, className }: { children: ReactNode; className: string }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const chapters = Array.from(root.querySelectorAll<HTMLElement>("[data-gallery-chapter]"));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      if (preference.matches || !visible) return;
      const height = window.innerHeight;
      for (const chapter of chapters) {
        const bounds = chapter.getBoundingClientRect();
        if (bounds.bottom < -height || bounds.top > height * 2) continue;
        const progress = Math.max(0, Math.min(1, (height - bounds.top) / (height + bounds.height)));
        chapter.style.setProperty("--travel", String(progress));
      }
    };
    const schedule = () => {
      if (!frame && visible && !preference.matches) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    }, { rootMargin: "100px" });
    observer.observe(root);
    const onPreference = () => {
      if (preference.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        chapters.forEach(chapter => chapter.style.removeProperty("--travel"));
      } else schedule();
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", onPreference);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", onPreference);
    };
  }, []);
  return <div ref={track} className={className}>{children}</div>;
}
