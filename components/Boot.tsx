"use client";

import { useEffect, useState } from "react";
import { useApp } from "./AppProvider";
import { FlagBR, FlagUK } from "./icons";
import { T, type Lang } from "@/lib/i18n";
import { ME } from "@/lib/content";

/**
 * Tela de entrada com seleção de idioma. Só aparece na home, uma vez por sessão.
 * Quem decide isso é o script inline do layout (html[data-phase="boot"]).
 */
export default function Boot() {
  const { setLang } = useApp();
  const [text, setText] = useState("");
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.phase !== "boot") return;
    const words = [T.pt.bt, T.en.bt];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[0]);
      return;
    }
    let alive = true;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      let i = 0;
      while (alive) {
        const w = words[i % 2];
        for (let k = 1; k <= w.length && alive; k++) {
          setText(w.slice(0, k));
          await sleep(58);
        }
        await sleep(1500);
        for (let k = w.length; k >= 0 && alive; k--) {
          setText(w.slice(0, k));
          await sleep(26);
        }
        await sleep(240);
        i++;
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const choose = (l: Lang) => {
    setLang(l);
    try {
      sessionStorage.setItem("booted", "1");
    } catch {}
    setOut(true);
    setTimeout(() => {
      document.documentElement.dataset.phase = "ready";
      window.scrollTo(0, 0);
    }, 600);
  };

  return (
    <div id="boot" className={out ? "out" : ""} role="dialog" aria-label="Idioma / Language">
      <div className="boot-in">
        <div className="boot-title" aria-live="polite">
          {text}
        </div>
        <div>
          <button className="opt" onClick={() => choose("pt")}>
            <span className="fl"><FlagBR /></span>
            Português
            <span className="ar">↗</span>
          </button>
          <button className="opt" onClick={() => choose("en")}>
            <span className="fl"><FlagUK /></span>
            English
            <span className="ar">↗</span>
          </button>
        </div>
      </div>
      <div className="boot-foot">{ME.name}</div>
    </div>
  );
}
