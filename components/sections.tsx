"use client";

import Link from "next/link";
import Image from "next/image";
import { useApp } from "./AppProvider";
import Reveal from "./Reveal";
import { IconGithub } from "./icons";
import TechnologyTags, { TechnologyIcon } from "./TechnologyTags";
import { PROJECTS } from "@/lib/projects";
import { ME, SKILLS } from "@/lib/content";

export function About() {
  const { t } = useApp();
  return (
    <section className="sec" id="sobre">
      <div className="wrap narrow">
        <Reveal>
          <h2>{t.aboutT}</h2>
        </Reveal>
        <Reveal className="about cm">
          {t.about.map((p, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </Reveal>
        <Reveal>
          <h3 className="sub">{t.eduT}</h3>
        </Reveal>
        <Reveal>
          {t.edu.map(([logo, title, detail]) => (
            <div className="edu" key={logo}>
              <Image className="edu-mark" src={`/brand/${logo}.png`} alt="" width={52} height={52} unoptimized />
              <div>
                <h4>{title}</h4>
                <small>{detail}</small>
              </div>
            </div>
          ))}
        </Reveal>
        <Reveal>
          <h3 className="sub" id="idiomas">{t.languagesT}</h3>
          <ul className="languages" aria-labelledby="idiomas">
            {t.languages.map(([flag, language, level]) => (
              <li className="language" key={flag}>
                <Image
                  className="language-flag"
                  src={`/flags/${flag}.png`}
                  alt=""
                  width={38}
                  height={26}
                  unoptimized
                />
                <div>
                  <strong>{language}</strong>
                  <small>{level}</small>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  const { t } = useApp();
  return (
    <section className="sec" id="experiencia">
      <div className="wrap narrow">
        <Reveal>
          <h2>{t.expT}</h2>
        </Reveal>
        <div className="tl">
          {t.exp.map((x, i) => (
            <Reveal key={x.r} delay={i * 70} className="tli">
              <div className="when">{x.w}</div>
              <h3>{x.r}</h3>
              <div className="org">{x.o}</div>
              <ul>
                {x.b.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  const { t } = useApp();
  return (
    <section className="sec" id="habilidades">
      <div className="wrap">
        <Reveal>
          <h2 className="c">{t.skT}</h2>
        </Reveal>
        <Reveal className="sk">
          {Object.entries(SKILLS).map(([name, icon]) => (
            <div className="cell" data-snap key={name}>
              <TechnologyIcon icon={icon} />
              {name}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Projects() {
  const { t, lang } = useApp();
  return (
    <section className="sec" id="projetos">
      <div className="wrap">
        <Reveal>
          <h2 className="c">{t.prT}</h2>
        </Reveal>
        <div>
          {PROJECTS.map((p) => {
            const q = p[lang];
            return (
              <Reveal key={p.id}>
                <Link href={`/projetos/${p.id}`} className={p.cover ? "proj" : "proj text-only"} data-snap>
                  {p.cover && (
                    <div className="project-media md">
                      <Image
                        src={`/projects/${p.cover}`}
                        alt=""
                        fill
                        unoptimized
                      />
                    </div>
                  )}
                  <div>
                    <div className="yr">{q.type}</div>
                    <h3 className="project-title">
                      {p.logo && (
                        <Image className="project-mark" src={`/projects/${p.logo}`} alt="" width={42} height={42} unoptimized />
                      )}
                      <span>{p.name}</span>
                    </h3>
                    <p>{q.d}</p>
                    <TechnologyTags names={p.tags} />
                  </div>
                  <span className="pgo" aria-hidden="true">↗</span>
                </Link>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="project-links">
          <a className="btn" href={`${ME.github}?tab=repositories`} target="_blank" rel="noopener noreferrer">
            <IconGithub />
            {t.allProjects}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
