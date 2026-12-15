"use client";

import Link from "next/link";
import Image from "next/image";
import { useApp } from "./AppProvider";
import Reveal from "./Reveal";
import Carousel from "./Carousel";
import Footer from "./Footer";
import TechnologyTags from "./TechnologyTags";
import { IconArrowUpRight, IconGithub } from "./icons";
import { ME } from "@/lib/content";
import type { Project } from "@/lib/projects";

const Plus = ({ s }: { s: React.CSSProperties }) => (
  <span className="plus" style={s} aria-hidden="true">+</span>
);

export default function ProjectPage({ project: p }: { project: Project }) {
  const { t, lang } = useApp();
  const q = p[lang];
  const study = q.caseStudy;
  const images = p.images?.map(({ file, alt }) => (
    <div className="project-media" key={file}>
      <Image src={`/projects/${file}`} alt={alt[lang]} fill unoptimized />
    </div>
  ));

  return (
    <>
      <article className="pp" data-project={p.id}>
        <div className="wrap">
          <Link className="back" href="/#projetos">
            ← {t.back}
          </Link>
          <h1 className="project-title">
            {p.logo && (
              <Image className="project-mark" src={`/projects/${p.logo}`} alt="" width={64} height={64} unoptimized />
            )}
            <span>{p.name}</span>
          </h1>
          <div className="meta">{q.type}</div>
          <p className="project-summary">{q.d}</p>
          <div className="cta shown">
            {p.site && (
              <a className="btn" href={p.site} target="_blank" rel="noopener noreferrer">
                <IconArrowUpRight />
                {t.site}
              </a>
            )}
            <a className="btn" href={`${ME.github}/${p.repository}`} target="_blank" rel="noopener noreferrer">
              <IconGithub />
              GitHub
            </a>
          </div>

          {images?.length === 1 && <Reveal className="project-still">{images[0]}</Reveal>}
          {images && images.length > 1 && (
            <Reveal>
              <Carousel slides={images} />
            </Reveal>
          )}

          {study && (
            <>
              <Reveal className="two">
                <Plus s={{ left: -7, top: -7 }} />
                <Plus s={{ right: -7, top: -7 }} />
                <Plus s={{ left: -7, bottom: -7 }} />
                <Plus s={{ right: -7, bottom: -7 }} />
                <div>
                  <h4>{t.prob}</h4>
                  <p>{study.problem}</p>
                </div>
                <div>
                  <h4>{t.sol}</h4>
                  <p>{study.solution}</p>
                </div>
              </Reveal>
              <Reveal>
                <h3 className="h">{t.archT}</h3>
              </Reveal>
              <Reveal className="arch">
                {study.details.map(([title, text]) => (
                  <div key={title}>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </div>
                ))}
              </Reveal>
            </>
          )}

          <Reveal>
            <h3 className="h">{t.techT}</h3>
          </Reveal>
          <Reveal>
            <TechnologyTags names={p.tags} />
          </Reveal>
        </div>
      </article>
      <div style={{ height: "clamp(40px,6vw,80px)" }} />
      <Footer />
    </>
  );
}
