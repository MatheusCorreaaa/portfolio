"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/useGoSection";
import { useApp } from "./AppProvider";

/** Carrossel nativo (scroll-snap) com setas, bolinhas e teclado. */
export default function Carousel({ slides }: { slides: ReactNode[] }) {
  const { lang } = useApp();
  const sc = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const n = slides.length;

  const go = (i: number) => {
    const el = sc.current;
    if (!el) return;
    const k = Math.max(0, Math.min(n - 1, i));
    el.scrollTo({ left: k * el.clientWidth, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const el = sc.current;
    if (el) setCur(Math.round(el.scrollLeft / el.clientWidth));
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(cur - 1);
    if (e.key === "ArrowRight") go(cur + 1);
  };

  return (
    <div className="car" tabIndex={0} onKeyDown={onKey}>
      <button className="cb p" aria-label={lang === "pt" ? "Imagem anterior" : "Previous image"} onClick={() => go(cur - 1)}>←</button>
      <button className="cb n" aria-label={lang === "pt" ? "Próxima imagem" : "Next image"} onClick={() => go(cur + 1)}>→</button>
      <div className="slides" ref={sc} onScroll={onScroll}>
        {slides.map((s, i) => (
          <div className="slide" key={i}>
            {s}
          </div>
        ))}
      </div>
      <div className="dots">
        {slides.map((_, i) => (
          <button key={i} aria-label={String(i + 1)} aria-current={i === cur} onClick={() => go(i)} />
        ))}
      </div>
    </div>
  );
}
