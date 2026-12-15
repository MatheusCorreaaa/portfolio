import type { Technology } from "./content";

export interface ProjectImage {
  file: string;
  alt: { pt: string; en: string };
}

interface ProjectText {
  type: string;
  d: string;
  caseStudy?: {
    problem: string;
    solution: string;
    details: readonly (readonly [string, string])[];
  };
}

export interface Project {
  id: string;
  name: string;
  repository: string;
  tags: readonly Technology[];
  site?: string;
  cover?: string;
  logo?: string;
  images?: readonly ProjectImage[];
  pt: ProjectText;
  en: ProjectText;
}

export const PROJECTS: readonly Project[] = [
  {
    id: "job-hunter",
    name: "Job Hunter",
    repository: "job-hunter",
    logo: "job-hunter.ico",
    site: "https://job-hunter-desktop-download.breezyfudge3.chatgpt.site",
    cover: "job-hunter.webp",
    images: [
      {
        file: "job-hunter-radar.png",
        alt: {
          pt: "Radar do Job Hunter com a lista de vagas e o painel de detalhes da vaga selecionada",
          en: "Job Hunter radar with a job list and the details of the selected listing",
        },
      },
      {
        file: "job-hunter-preferencias.png",
        alt: {
          pt: "Preferências do radar para áreas, cargos e níveis de interesse",
          en: "Radar preferences for job fields, roles, and seniority levels",
        },
      },
    ],
    tags: ["Electron", "JavaScript", "Node.js"],
    pt: {
      type: "Aplicativo desktop",
      d: "Radar de vagas com filtros, favoritos e acompanhamento de candidaturas.",
      caseStudy: {
        problem: "Buscar em portais diferentes dificulta comparar vagas e acompanhar cada candidatura.",
        solution: "O Job Hunter reúne busca, vagas salvas e etapas de candidatura em um aplicativo desktop.",
        details: [
          ["Radar de vagas", "O radar consulta fontes públicas, verifica vagas na origem e ordena os resultados de acordo com as preferências do perfil."],
          ["Acompanhamento", "O painel registra as etapas das candidaturas, aceita registros manuais e guarda anotações."],
        ],
      },
    },
    en: {
      type: "Desktop app",
      d: "Job discovery with filters, saved listings, and application tracking.",
      caseStudy: {
        problem: "Searching across multiple job boards makes it difficult to compare openings and track each application.",
        solution: "Job Hunter combines discovery, saved jobs, and application stages in a desktop app.",
        details: [
          ["Job radar", "The radar searches public sources, checks listings at their source, and ranks results by profile preferences."],
          ["Application tracking", "The dashboard records application stages, supports manual entries, and saves notes."],
        ],
      },
    },
  },
  {
    id: "resolution-fast",
    name: "Resolution Fast",
    repository: "ResolutionFast",
    logo: "resolution-fast.png",
    cover: "resolution-fast.png",
    images: [
      {
        file: "resolution-fast.png",
        alt: { pt: "Ícone roxo do Resolution Fast", en: "Purple Resolution Fast app icon" },
      },
    ],
    tags: ["C#", "Windows Forms", "Win32"],
    pt: {
      type: "Utilitário para Windows",
      d: "Alterna entre resoluções de tela favoritas com um clique ou atalho de teclado.",
      caseStudy: {
        problem: "Trocar de resolução com frequência exige repetir vários passos nas configurações do Windows.",
        solution: "O aplicativo reúne resoluções favoritas e personalizadas e permite associá-las a atalhos.",
        details: [
          ["API do Windows", "A interface em Windows Forms chama a API nativa para aplicar a resolução escolhida."],
          ["Preferências", "O aplicativo salva favoritos e atalhos no Registro do Windows e pode ficar na bandeja do sistema."],
        ],
      },
    },
    en: {
      type: "Windows utility",
      d: "Switch between favorite screen resolutions with a click or keyboard shortcut.",
      caseStudy: {
        problem: "Switching resolutions regularly means repeating several steps in Windows settings.",
        solution: "The app collects favorite and custom resolutions and lets users assign shortcuts to them.",
        details: [
          ["Windows API", "The Windows Forms interface calls the native API to apply the selected resolution."],
          ["Preferences", "The app saves favorites and shortcuts in the Windows Registry and can run in the system tray."],
        ],
      },
    },
  },
  {
    id: "the-new-york-coffee",
    name: "The New York Coffee – Alphaville",
    repository: "tnyc-alphaville",
    logo: "coffee.png",
    site: "https://matheuscorreaaa.github.io/tnyc-alphaville/",
    cover: "the-new-york-coffee.webp",
    images: [
      {
        file: "the-new-york-coffee.webp",
        alt: {
          pt: "Página inicial de The New York Coffee em Alphaville",
          en: "The New York Coffee Alphaville home page",
        },
      },
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    pt: {
      type: "Site",
      d: "Cardápio digital, avaliações e informações para visitar a unidade Rio Negro, em Alphaville.",
      caseStudy: {
        problem: "Quem planeja visitar a cafeteria precisa encontrar o cardápio, os preços e as informações da unidade.",
        solution: "O site reúne cardápio com fotos, avaliações e detalhes para a visita em uma página.",
        details: [
          ["Site estático", "A página usa HTML, CSS e JavaScript e pode ser servida diretamente."],
          ["Cardápio", "Os produtos e preços ficam em JavaScript, e o site inclui um link para o cardápio oficial."],
        ],
      },
    },
    en: {
      type: "Website",
      d: "Digital menu, reviews, and visitor information for the Rio Negro coffee shop in Alphaville.",
      caseStudy: {
        problem: "People planning a visit need to find the menu, prices, and details about the location.",
        solution: "The site brings together a photo menu, customer reviews, and practical visitor information on one page.",
        details: [
          ["Static site", "The page uses HTML, CSS, and JavaScript and can be served directly."],
          ["Menu", "JavaScript holds the products and prices, and the site links to the official menu."],
        ],
      },
    },
  },
  {
    id: "saldo-financas",
    name: "Accounts",
    repository: "saldo-financas",
    site: "https://accounts-matheuscorrea.vercel.app/",
    logo: "saldo-icon.svg",
    cover: "accounts-visao-geral.png",
    images: [
      {
        file: "accounts-visao-geral.png",
        alt: {
          pt: "Visão geral do Accounts com indicadores de entradas, saídas e saldo, além dos gráficos de evolução mensal e gastos por categoria",
          en: "Accounts overview showing income, expenses, and balance, along with monthly trends and spending by category",
        },
      },
      {
        file: "accounts-login.png",
        alt: {
          pt: "Tela de login do Accounts com campos de e-mail e senha e opções para recuperar a senha ou criar uma conta",
          en: "Accounts sign-in screen with email and password fields and options to reset a password or create an account",
        },
      },
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    pt: { type: "Aplicação web", d: "Painel de finanças pessoais com saldo mensal, gastos por categoria e metas de poupança. Cada conta salva seus dados no Supabase." },
    en: { type: "Web app", d: "A personal finance dashboard with monthly balances, spending by category, and savings goals. Each account’s data is stored in Supabase." },
  },
  {
    id: "buscante-livros",
    name: "Buscante",
    repository: "buscante-livros",
    tags: ["Angular", "TypeScript", "RxJS"],
    pt: { type: "Aplicação web", d: "Interface em Angular para buscar livros e navegar pelos resultados." },
    en: { type: "Web app", d: "An Angular interface for searching books and browsing results." },
  },
];

export function getProject(id: string) {
  return PROJECTS.find((project) => project.id === id);
}
