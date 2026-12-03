"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useApp } from "./AppProvider";
import { IconDownload, IconGithub, IconLinkedin } from "./icons";
import { ME } from "@/lib/content";

function NameLetters({ name }: { name: string }) {
  let i = 0;
  return (
    <>
      {name.split(" ").map((w, wi) => (
        <span key={wi}>
          <span className="w">
            {[...w].map((c, ci) => (
              <span key={ci} className="ch" style={{ "--i": i++ } as CSSProperties}>
                {c}
              </span>
            ))}
          </span>{" "}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const { t, lang } = useApp();
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () =>
      setClock(
        `${ME.tzLabel} · ${new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: ME.tz,
        }).format(new Date())} (UTC−3)`,
      );
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, [lang]);

  return (
    <section className="hero" id="inicio">
      <div className="wrap">
        <div className="status">
          <span>
            <i className="dot" />
            {clock}
          </span>
        </div>
        <h1 className="name" aria-label={ME.name}>
          <NameLetters name={ME.name} />
        </h1>
        <p className="role">{t.role}</p>
        <div className="cta">
          <a className="btn" href={ME.cvUrl} download>
            <IconDownload />
            {t.cv}
          </a>
          <a className="btn" href={ME.github} target="_blank" rel="noopener noreferrer">
            <IconGithub />
            GitHub
          </a>
          <a className="btn" href={ME.linkedin} target="_blank" rel="noopener noreferrer">
            <IconLinkedin />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
