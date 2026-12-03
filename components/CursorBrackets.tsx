"use client";

import { useEffect, useRef } from "react";

const SEL = "a,button,[data-snap],input";

/** Colchetes "viewfinder" que seguem o mouse e se encaixam no elemento interativo sob ele. */
export default function CursorBrackets() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cur = ref.current;
    if (!cur) return;
    const root = document.documentElement;
    let tx = -99, ty = -99, tw = 26, th = 26;
    let x = tx, y = ty, w = tw, h = th;
    let el: Element | null = null;
    let raf = 0;

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      cur.classList.add("on");
      root.style.setProperty("--mx", e.clientX + "px");
      root.style.setProperty("--my", e.clientY + "px");
      const t = e.target as Element | null;
      el = t && t.closest ? t.closest(SEL) : null;
      if (!el) {
        tw = th = 26;
        tx = e.clientX - 13;
        ty = e.clientY - 13;
      }
    };
    const leave = () => cur.classList.remove("on");

    const loop = () => {
      if (el && el.isConnected) {
        const r = el.getBoundingClientRect();
        const p = el.matches(".btn,.chip,.mail button,.cb") ? 6 : 9;
        tx = r.left - p;
        ty = r.top - p;
        tw = r.width + p * 2;
        th = r.height + p * 2;
        cur.classList.add("snap");
      } else {
        el = null;
        cur.classList.remove("snap");
      }
      x += (tx - x) * 0.3;
      y += (ty - y) * 0.3;
      w += (tw - w) * 0.3;
      h += (th - h) * 0.3;
      cur.style.transform = `translate(${x}px,${y}px)`;
      cur.style.width = w + "px";
      cur.style.height = h + "px";
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("mouseleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      root.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div id="cur" ref={ref} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}
