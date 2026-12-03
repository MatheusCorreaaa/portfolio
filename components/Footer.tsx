"use client";

import { useApp } from "./AppProvider";
import Reveal from "./Reveal";
import { IconCopy, IconGithub, IconLinkedin } from "./icons";
import { useGoSection } from "@/lib/useGoSection";
import { ME, SEC } from "@/lib/content";

/** Contato + colunas + wordmark gigante cortado na base. */
export default function Footer() {
  const { t, toast } = useApp();
  const go = useGoSection();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ME.email);
      toast(t.copy);
    } catch {
      const el = document.getElementById("mail-text");
      if (el) {
        const r = document.createRange();
        r.selectNodeContents(el);
        const s = window.getSelection();
        s?.removeAllRanges();
        s?.addRange(r);
      }
      toast(t.copyFail);
    }
  };

  return (
    <>
      <section className="sec contact" id="contato">
        <div className="wrap">
          <div className="ft">
            <Reveal>
              <h2>{t.ctT}</h2>
              <p className="lead">{t.ctL}</p>
              <div className="mail">
                <span id="mail-text">{ME.email}</span>
                <button onClick={copy} aria-label={t.copyLabel}>
                  <IconCopy />
                </button>
              </div>
            </Reveal>
            <Reveal className="col">
              <h5>{t.nav}</h5>
              {t.menu.map((m, i) => (
                <button key={SEC[i]} onClick={() => go(SEC[i])}>
                  {m.charAt(0) + m.slice(1).toLowerCase()}
                </button>
              ))}
            </Reveal>
            <Reveal className="col">
              <h5>{t.soc}</h5>
              <a href={ME.github} target="_blank" rel="noopener noreferrer">
                <IconGithub />
                GitHub
              </a>
              <a href={ME.linkedin} target="_blank" rel="noopener noreferrer">
                <IconLinkedin />
                LinkedIn
              </a>
            </Reveal>
          </div>
        </div>
      </section>
      <div className="wrap legal">
        <span>© {new Date().getFullYear()} {ME.name}</span>
      </div>
      <div className="word" aria-hidden="true">
        {ME.name}
      </div>
    </>
  );
}
