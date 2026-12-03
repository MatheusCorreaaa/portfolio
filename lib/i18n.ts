export type Lang = "pt" | "en";

export interface Dict {
  role: string;
  cv: string;
  menu: readonly string[];
  mt: string;
  mc: string;
  aboutT: string;
  about: readonly string[];
  eduT: string;
  edu: readonly (readonly [logo: "descomplica" | "alura", title: string, detail: string])[];
  languagesT: string;
  languages: string;
  expT: string;
  exp: readonly {
    r: string;
    o: string;
    w: string;
    b: readonly string[];
  }[];
  skT: string;
  prT: string;
  back: string;
  site: string;
  prob: string;
  sol: string;
  archT: string;
  techT: string;
  allProjects: string;
  ctT: string;
  ctL: string;
  nav: string;
  soc: string;
  copyLabel: string;
  copy: string;
  copyFail: string;
  bt: string;
  metaDesc: string;
}

export const T: Record<Lang, Dict> = {
  pt: {
    role: "Desenvolvedor Front-end",
    cv: "Baixar CV",
    menu: ["INÍCIO", "SOBRE", "EXPERIÊNCIA", "HABILIDADES", "PROJETOS", "CONTATO"],
    mt: "Menu",
    mc: "Fechar",
    aboutT: "Sobre mim",
    about: [
      "Sou <b>Matheus Correa</b>, desenvolvedor front-end com experiência em interfaces responsivas, integração de APIs REST e programação reativa com <b>Angular, TypeScript e RxJS</b>.",
      "Curso Análise e Desenvolvimento de Sistemas e aplico o que aprendo em aplicações web, automações e utilitários para desktop.",
    ],
    eduT: "Formação",
    edu: [
      ["descomplica", "Análise e Desenvolvimento de Sistemas", "Descomplica Faculdade Digital · desde 2025"],
      ["alura", "Cursos complementares", "Alura · Angular, RxJS, Git, JavaScript e desenvolvimento web responsivo"],
    ],
    languagesT: "Idiomas",
    languages: "Português nativo, inglês intermediário e espanhol intermediário.",
    expT: "Experiência",
    exp: [
      {
        r: "Aprendiz Desenvolvedor Front-end",
        o: "KPEyes",
        w: "2024–2025",
        b: [
          "Desenvolvimento de aplicações e funcionalidades utilizando JavaScript, TypeScript e Angular.",
          "Criação de interfaces responsivas, componentizadas e orientadas à experiência do usuário (UI/UX).",
          "Integração de funcionalidades utilizando Firebase, incluindo autenticação, armazenamento e serviços em nuvem.",
          "Desenvolvimento e integração de APIs REST, utilizando Node.js e conhecimentos em SQL.",
          "Utilização de Git e GitHub para versionamento, organização e colaboração no código.",
          "Aplicação de boas práticas de desenvolvimento de software, organização de código e resolução de problemas.",
          "Utilização de ferramentas de Inteligência Artificial, como ChatGPT, Gemini e Claude Code, como apoio ao desenvolvimento e produtividade.",
        ],
      },
      {
        r: "Atendente",
        o: "McDonald’s",
        w: "2020–2021",
        b: [
          "Atendimento ao cliente, desenvolvendo comunicação, relacionamento interpessoal e resolução de problemas.",
          "Atuação em equipe, mantendo colaboração, organização e comunicação em um ambiente dinâmico.",
          "Execução de atividades com foco em agilidade, qualidade e cumprimento de processos e padrões.",
          "Desenvolvimento de organização, responsabilidade e gestão de prioridades, conciliando diferentes demandas da operação.",
        ],
      },
    ],
    skT: "Habilidades",
    prT: "Projetos",
    back: "Voltar aos projetos",
    site: "Visitar site",
    prob: "Problema",
    sol: "Solução",
    archT: "Arquitetura e desafios técnicos",
    techT: "Tecnologias utilizadas",
    allProjects: "Mais repositórios no GitHub",
    ctT: "Entre em contato",
    ctL: "Me envie um e-mail e responderei assim que puder.",
    nav: "Navegação",
    soc: "Redes sociais",
    copyLabel: "Copiar e-mail",
    copy: "E-mail copiado",
    copyFail: "Selecione o e-mail e copie com Ctrl+C",
    bt: "Escolha seu idioma",
    metaDesc:
      "Portfólio de Matheus Correa, desenvolvedor front-end com experiência em Angular, TypeScript, RxJS e integração de APIs REST.",
  },
  en: {
    role: "Front-end Developer",
    cv: "Download CV",
    menu: ["HOME", "ABOUT", "EXPERIENCE", "SKILLS", "PROJECTS", "CONTACT"],
    mt: "Menu",
    mc: "Close",
    aboutT: "About me",
    about: [
      "I’m <b>Matheus Correa</b>, a front-end developer with experience in responsive interfaces, REST API integration, and reactive programming with <b>Angular, TypeScript, and RxJS</b>.",
      "I study Systems Analysis and Development and apply what I learn to web applications, automation, and desktop utilities.",
    ],
    eduT: "Education",
    edu: [
      ["descomplica", "Systems Analysis and Development", "Descomplica Faculdade Digital · since 2025"],
      ["alura", "Additional courses", "Alura · Angular, RxJS, Git, JavaScript, and responsive web development"],
    ],
    languagesT: "Languages",
    languages: "Native Portuguese, intermediate English, and intermediate Spanish.",
    expT: "Experience",
    exp: [
      {
        r: "Front-end Developer Apprentice",
        o: "KPEyes",
        w: "2024–2025",
        b: [
          "Developed applications and features using JavaScript, TypeScript, and Angular.",
          "Built responsive, component-based interfaces with a focus on user experience (UI/UX).",
          "Integrated Firebase features, including authentication, storage, and cloud services.",
          "Developed and integrated REST APIs using Node.js and SQL.",
          "Used Git and GitHub for version control, code organization, and collaboration.",
          "Applied software development best practices to organize code and solve problems.",
          "Used AI tools such as ChatGPT, Gemini, and Claude Code to support development and improve productivity.",
        ],
      },
      {
        r: "Crew Member",
        o: "McDonald’s",
        w: "2020–2021",
        b: [
          "Served customers while developing communication, interpersonal, and problem-solving skills.",
          "Worked as part of a team, staying organized and communicating in a fast-paced environment.",
          "Completed tasks efficiently and with attention to quality, following established procedures and standards.",
          "Developed organization, accountability, and prioritization skills while balancing different operational demands.",
        ],
      },
    ],
    skT: "Skills",
    prT: "Projects",
    back: "Back to projects",
    site: "Visit site",
    prob: "Problem",
    sol: "Solution",
    archT: "Architecture and technical challenges",
    techT: "Technologies used",
    allProjects: "More repositories on GitHub",
    ctT: "Get in touch",
    ctL: "Send me an email and I will reply as soon as I can.",
    nav: "Navigation",
    soc: "Social",
    copyLabel: "Copy email",
    copy: "Email copied",
    copyFail: "Select the email and copy with Ctrl+C",
    bt: "Choose your language",
    metaDesc:
      "Portfolio of Matheus Correa, a front-end developer with experience in Angular, TypeScript, RxJS, and REST API integration.",
  },
};
