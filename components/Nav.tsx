"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useApp } from "./AppProvider";
import { IconGlobe } from "./icons";
import { useGoSection } from "@/lib/useGoSection";
import { ME } from "@/lib/content";

export default function Nav() {
  const { t, lang, toggleLang, setMenuOpen } = useApp();
  const go = useGoSection();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header id="nav" className={solid ? "solid" : ""}>
      <div className="wrap">
        <button className="logo" onClick={() => go("inicio")} aria-label={t.menu[0]}>
          <Image className="nav-mark" src="/brand/matheus.png" alt="" width={26} height={19} unoptimized />
          <span>{ME.name}</span>
        </button>
        <div className="navr">
          <button onClick={toggleLang} aria-label="Idioma / Language">
            <IconGlobe />
            <span>{lang.toUpperCase()}</span>
          </button>
          <button onClick={() => setMenuOpen(true)} aria-haspopup="dialog">
            <span>{t.mt}</span> <span aria-hidden="true">+</span>
          </button>
        </div>
      </div>
    </header>
  );
}
