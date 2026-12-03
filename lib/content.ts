/**
 * Dados pessoais e listas fixas do portfólio.
 * Edite aqui: nome, e-mail, redes, skills. Textos traduzidos ficam em lib/i18n.ts
 * e os projetos em lib/projects.ts.
 */
export const ME = {
  name: "Matheus Correa",
  email: "mcorreia073@gmail.com",
  github: "https://github.com/MatheusCorreaaa",
  linkedin: "https://www.linkedin.com/in/matheus-correa-798439250/",
  cvUrl: "/Matheus_Correa_Curriculo.pdf",
  tz: "America/Sao_Paulo",
  tzLabel: "Rio de Janeiro, RJ",
} as const;

export const SKILLS = {
  Angular: "angular",
  TypeScript: "typescript",
  RxJS: "rxjs",
  JavaScript: "javascript",
  HTML: "html5",
  CSS: "css",
  SCSS: "sass",
  "APIs REST": "network",
  "Node.js": "nodedotjs",
  Firebase: "firebase",
  SQL: "database",
  Git: "git",
  GitHub: "github",
  Electron: "electron",
  "C#": "csharp",
  "Next.js": "nextdotjs",
} as const;

export const TECHNOLOGY_ICONS = {
  ...SKILLS,
  "Windows Forms": "windows11",
  Win32: "windows11",
} as const;

export type Technology = keyof typeof TECHNOLOGY_ICONS;

/** ids das seções, na ordem do menu */
export const SEC = [
  "inicio",
  "sobre",
  "experiencia",
  "habilidades",
  "projetos",
  "contato",
] as const;
export type SectionId = (typeof SEC)[number];
