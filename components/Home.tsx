"use client";

import Hero from "./Hero";
import Footer from "./Footer";
import { About, Experience, Skills, Projects } from "./sections";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Footer />
    </>
  );
}
