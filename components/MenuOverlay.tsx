"use client";

import { useEffect, useRef } from "react";
import { useApp } from "./AppProvider";
import { IconGlobe } from "./icons";
import { useGoSection } from "@/lib/useGoSection";
import { ME, SEC } from "@/lib/content";

/** Painel branco que desliza da direita, com os itens numerados em caixa alta. */
export default function MenuOverlay() {
  const { t, lang, toggleLang, menuOpen, setMenuOpen } = useApp();
  const go = useGoSection();
  const closeRef = useRef<HTMLButtonElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (menuOpen) {
      const id = setTimeout(() => closeRef.current?.focus(), 50);
      return () => clearTimeout(id);
    }
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setMenuOpen]);

  return (
    <div id="menu" className={menuOpen ? "open" : ""} aria-hidden={!menuOpen} inert={!menuOpen}>
      <div className="bd" onClick={() => setMenuOpen(false)} />
      <div className="pn" role="dialog" aria-label="Menu">
        <div className="pn-top">
          <button onClick={toggleLang}>
            <IconGlobe />
            <span>{lang.toUpperCase()}</span>
          </button>
          <button ref={closeRef} onClick={() => setMenuOpen(false)}>
            <span>{t.mc}</span> ✕
          </button>
        </div>
        <nav className="pn-list">
          {t.menu.map((m, i) => (
            <button
              key={SEC[i]}
              className="mi"
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => go(SEC[i])}
            >
              {m}
              <sup>0{i + 1}</sup>
            </button>
          ))}
        </nav>
        <div className="pn-foot">
          <a href={ME.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={ME.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </div>
  );
}
