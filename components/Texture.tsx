"use client";

import { useEffect, useRef } from "react";

/**
 * Fundo de "código": duas camadas de canvas com a mesma grade de caracteres.
 * A camada de cima é mais clara e só aparece perto do cursor (máscara CSS em --mx/--my).
 * Pontos da grade mudam aos poucos para dar vida ao fundo.
 */
export default function Texture() {
  const a = useRef<HTMLCanvasElement>(null);
  const b = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ca = a.current?.getContext("2d");
    const cb = b.current?.getContext("2d");
    if (!a.current || !b.current || !ca || !cb) return;
    const A = a.current;
    const B = b.current;
    const cw = 11;
    const ch = 16;
    const chars = "01{}[]()<>/;=+-*&|#$%abcdef0123456789";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0;
    let grid: string[] = [];

    const rc = () => (Math.random() < 0.34 ? chars[Math.floor(Math.random() * chars.length)] : "");

    const cell = (i: number) => {
      const x = (i % cols) * cw;
      const y = Math.floor(i / cols) * ch;
      ca.clearRect(x, y, cw, ch);
      cb.clearRect(x, y, cw, ch);
      const c = grid[i];
      if (c) {
        ca.fillText(c, x + 1, y + 2);
        cb.fillText(c, x + 1, y + 2);
      }
    };

    const size = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      A.width = B.width = w;
      A.height = B.height = h;
      cols = Math.ceil(w / cw);
      const rows = Math.ceil(h / ch);
      grid = Array.from({ length: cols * rows }, rc);
      ca.font = cb.font = '11px "JetBrains Mono", ui-monospace, monospace';
      ca.textBaseline = cb.textBaseline = "top";
      ca.fillStyle = "rgba(255,255,255,.05)";
      cb.fillStyle = "rgba(185,215,255,.42)";
      for (let i = 0; i < grid.length; i++) cell(i);
    };

    size();
    window.addEventListener("resize", size);
    document.fonts?.ready.then(size);

    let timer: ReturnType<typeof setInterval> | undefined;
    if (!reduce) {
      timer = setInterval(() => {
        for (let k = 0; k < 70; k++) {
          const i = Math.floor(Math.random() * grid.length);
          grid[i] = rc();
          cell(i);
        }
      }, 110);
    }
    return () => {
      window.removeEventListener("resize", size);
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <>
      <canvas id="tex" ref={a} aria-hidden="true" />
      <canvas id="tex2" ref={b} aria-hidden="true" />
      <div id="vig" aria-hidden="true" />
    </>
  );
}
