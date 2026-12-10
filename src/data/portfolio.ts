export type Lang = 'pt' | 'en';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  context: LocalizedText;
  highlights: {
    pt: string[];
    en: string[];
  };
  tags: string[];
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  status: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  architectureNote: LocalizedText;
  stack: string[];
  repoUrl: string;
}

export interface StackBranch {
  id: string;
  label: LocalizedText;
  items: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Saulo Zonta Camargo Vieira',
    shortName: 'Saulo Zonta',
    handle: 'SZonta',
    role: {
      pt: 'Desenvolvedor de Software Full Stack',
      en: 'Full Stack Software Engineer',
    },
    headlineStack: 'C# · .NET · React · Next.js · TypeScript',
    location: {
      pt: 'Osasco, SP · Brasil',
      en: 'Osasco, SP · Brazil',
    },
    availability: {
      pt: 'Aberto a oportunidades Full Stack & Back-end (.NET) — Brasil & Internacional (Remoto)',
      en: 'Open to Full Stack & Back-end (.NET) roles — Brazil & International (Remote)',
    },
    summary: {
      pt: 'Desenvolvedor Full Stack com quase 3 anos de experiência em produção construindo e evoluindo sistemas B2B de grande porte com C#/.NET no back-end e React, Next.js e TypeScript no front-end. Atuação ponta a ponta — de APIs REST e BFFs do zero com mensageria e cache até interfaces web, containerização e observabilidade. Experiência prévia de 1 ano e 6 meses como estagiário de Product Owner na Azul Linhas Aéreas, unindo entrega técnica com visão de negócio.',
      en: 'Full Stack Software Engineer with nearly 3 years of production experience building and evolving large-scale B2B systems with C#/.NET on the back end and React, Next.js, and TypeScript on the front end. End-to-end delivery — from REST APIs and BFFs built from scratch with messaging and caching to web interfaces, containerization, and observability. Prior 1.5 years as a Product Owner Intern at Azul Brazilian Airlines, combining technical execution with product and business clarity.',
    },
    links: {
      github: 'https://github.com/SZonta',
      linkedin: 'https://www.linkedin.com/in/saulo-zonta/',
      email: 'saulozontacv@gmail.com',
      cvPt: '/cv/Saulo_Zonta_CV_PT.pdf',
      cvEn: '/cv/Saulo_Zonta_CV_EN.pdf',
    },
    education: {
      degree: {
        pt: 'Bacharelado em Sistemas de Informação',
        en: "Bachelor's Degree in Information Systems",
      },
      institution: 'Faculdade Anhanguera Educacional',
      period: '2021 – 2025',
    },
    languages: {
      pt: 'Português (Nativo) · Inglês (Intermediário-avançado B2)',
      en: 'Portuguese (Native) · English (Upper-Intermediate B2)',
    },
  },

  experiences: [
    {
      id: '5by5',
      company: '5by5 | Soluções em Sistemas',
      role: {
        pt: 'Desenvolvedor de Software Full Stack',
        en: 'Full Stack Software Engineer',
      },
      period: {
        pt: 'mar/2024 – Atual',
        en: 'Mar 2024 – Present',
      },
      location: {
        pt: 'Remoto',
        en: 'Remote',
      },
      context: {
        pt: 'Alocado na squad Produtos Canais B2B da Azul Linhas Aéreas, atuando em múltiplos sistemas em produção que sustentam os portais de Agências, Empresas, Fretamento e Grupos.',
        en: 'Allocated to the B2B Channels Products squad (Produtos Canais B2B) at Azul Brazilian Airlines, working across multiple production systems supporting the Agencies, Corporate, Charter, and Groups portals.',
      },
      highlights: {
        pt: [
          'Criação do zero de APIs REST e BFFs com C#, ASP.NET Core (.NET 6, 8 e 10) e Entity Framework, integrando MongoDB, SQL Server e serviços externos.',
          'Desenvolvimento e manutenção de portais web em React, Next.js e TypeScript (Portal de Agências e Portal de Grupos); telas pontuais em Angular (Fretamento) e evolução de legado (Portal Empresas).',
          'Clean Architecture, DDD, SOLID, CQRS, MediatR e Strategy; mensageria com Azure Service Bus e RabbitMQ, cache com Redis e manutenção de crons.',
          'Dockerfiles e manifestos Kubernetes para CI/CD, releases para homologação no Azure DevOps e observabilidade no Datadog.',
          'Atuação em time Scrum com uso diário de Claude Code para acelerar desenvolvimento, revisão e depuração.',
        ],
        en: [
          'Built REST APIs and BFFs from scratch using C#, ASP.NET Core (.NET 6, 8, and 10), and Entity Framework, integrating MongoDB, SQL Server, and external services.',
          'Developed and maintained web portals with React, Next.js, and TypeScript (Agencies and Groups portals); delivered targeted Angular screens (Charter) and maintained a legacy Corporate portal.',
          'Applied Clean Architecture, DDD, SOLID, CQRS, MediatR, and Strategy; asynchronous messaging with Azure Service Bus and RabbitMQ, Redis caching, and cron maintenance.',
          'Configured Dockerfiles and Kubernetes manifests for CI/CD pipelines, staging releases in Azure DevOps, and log monitoring with Datadog.',
          'Scrum delivery using Claude Code daily to accelerate engineering, code review, and debugging.',
        ],
      },
      tags: ['C#', '.NET 6/8/10', 'React', 'Next.js', 'TypeScript', 'Azure Service Bus', 'RabbitMQ', 'Docker', 'Kubernetes', 'Datadog'],
    },
    {
      id: 'azul',
      company: 'Azul Linhas Aéreas Brasileiras',
      role: {
        pt: 'Estagiário de Product Owner (PO)',
        en: 'Product Owner Intern',
      },
      period: {
        pt: 'out/2022 – mar/2024',
        en: 'Oct 2022 – Mar 2024',
      },
      location: {
        pt: 'Barueri, SP',
        en: 'Barueri, SP, Brazil',
      },
      context: {
        pt: 'Atuação na mesma squad Produtos Canais B2B onde hoje atua como desenvolvedor, com foco principal no Portal Empresas e apoio aos portais de Agências, Fretamento e Grupos.',
        en: 'Worked on the same B2B Channels Products squad where I now serve as an engineer, focusing on the Corporate Portal and supporting Agencies, Charter, and Groups.',
      },
      highlights: {
        pt: [
          'Escrita e refinamento de User Stories (US) e apoio à priorização de backlog.',
          'Participação ativa nas cerimônias Scrum (daily, planning, refinamento, review e retro).',
          'Ponte direta entre engenharia e áreas de negócio, acompanhando entregas até a implantação.',
        ],
        en: [
          'Authored and refined User Stories and supported backlog prioritization.',
          'Participated in all Scrum ceremonies (daily, planning, refinement, review, and retrospective).',
          'Bridged engineering teams and business stakeholders through production rollout.',
        ],
      },
      tags: ['Product Ownership', 'User Stories', 'Scrum', 'Backlog', 'B2B Portals'],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: 'quadra',
      code: '01',
      name: 'Quadra',
      status: {
        pt: 'WEB ENGINE',
        en: 'WEB ENGINE',
      },
      tagline: {
        pt: 'Motor de fechamento mensal e conciliação determinística de planilhas',
        en: 'Client-side monthly financial closing & deterministic spreadsheet reconciliation engine',
      },
      description: {
        pt: 'Automatiza conferências mensais de planilhas (.xlsx/.csv) 100% no navegador via Web Worker, com conciliação 1:1 e 1:N, rateio exato pelo Largest Remainder Method e exportação auditável em Excel e PDF.',
        en: 'Automates monthly spreadsheet closing (.xlsx/.csv) 100% locally via Web Worker with 1:1 and 1:N reconciliation, exact allocations via Largest Remainder Method, and auditable Excel/PDF exports.',
      },
      architectureNote: {
        pt: 'Clean Architecture (fronteira imposta por ESLint), precisão monetária em bigint (zero float), CSP estrita e testes com Vitest + fast-check.',
        en: 'Clean Architecture (ESLint-enforced domain boundary), bigint cent-level precision (zero floats), strict CSP, and Vitest + fast-check.',
      },
      stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Web Worker', 'Clean Architecture', 'Vitest'],
      repoUrl: 'https://github.com/SZonta/quadra',
    },
    {
      id: 'contraponto',
      code: '02',
      name: 'Contraponto',
      status: {
        pt: 'DESKTOP AI',
        en: 'DESKTOP AI',
      },
      tagline: {
        pt: 'App desktop Windows unindo Claude Code e Codex em um único fluxo',
        en: 'Windows desktop app bringing Claude Code and Codex into a shared workflow',
      },
      description: {
        pt: 'Integra Claude Code (Claude Agent SDK) e Codex (JSON-RPC/stdio) em um chat compartilhado por projeto com handoffs automáticos, desfazer via shadow-git checkpoints e tarefas agendadas.',
        en: 'Combines Claude Code (Claude Agent SDK) and Codex (JSON-RPC/stdio) in a shared project chat with automatic handoffs, shadow-git checkpoint undo, and scheduled tasks.',
      },
      architectureNote: {
        pt: 'Electron + React 19 + TypeScript com persistência local em SQLite, testes em Vitest e empacotamento NSIS para Windows.',
        en: 'Electron + React 19 + TypeScript backed by local SQLite persistence, Vitest suite, and Windows NSIS packaging.',
      },
      stack: ['Electron', 'React 19', 'TypeScript', 'SQLite', 'Claude Agent SDK', 'Vitest'],
      repoUrl: 'https://github.com/SZonta/contraponto',
    },
    {
      id: 'fita-sem-etiqueta',
      code: '03',
      name: 'Fita Sem Etiqueta',
      status: {
        pt: 'GAME DEV · C#',
        en: 'GAME DEV · C#',
      },
      tagline: {
        pt: 'Jogo de terror VHS em primeira pessoa ambientado no Brasil de 1996',
        en: 'First-person VHS horror game set in a 1996 Brazilian video rental store',
      },
      description: {
        pt: 'Experiência narrativa em primeira pessoa com estética de locadora brasileira dos anos 90, renderização Forward+ Vulkan, física Jolt e localização completa em PT, EN e ES.',
        en: 'First-person narrative horror set in a 1990s Brazilian video store with Forward+ Vulkan rendering, Jolt physics, and PT/EN/ES localization.',
      },
      architectureNote: {
        pt: 'Construído em Godot 4 + C# (.NET 10) com máquina de estados desacoplada e assets 3D criados no Blender.',
        en: 'Built with Godot 4 + C# (.NET 10), decoupled story state machine, and custom 3D assets in Blender.',
      },
      stack: ['Godot 4', 'C#', '.NET 10', 'Vulkan', 'Blender'],
      repoUrl: 'https://github.com/SZonta/fita-sem-etiqueta',
    },
  ] satisfies ProjectItem[],

  stackBranches: [
    {
      id: 'backend',
      label: { pt: 'Back-end', en: 'Back-end' },
      items: ['C#', '.NET (6, 8, 10)', 'ASP.NET Core Web API', 'Entity Framework', 'REST APIs', 'Microservices', 'BFF', 'Crons'],
    },
    {
      id: 'frontend',
      label: { pt: 'Front-end', en: 'Front-end' },
      items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Angular', 'HTML5', 'CSS3'],
    },
    {
      id: 'architecture',
      label: { pt: 'Arquitetura', en: 'Architecture' },
      items: ['Clean Architecture', 'DDD', 'SOLID', 'CQRS', 'MediatR', 'Strategy', 'System Integration'],
    },
    {
      id: 'data',
      label: { pt: 'Dados & Mensageria', en: 'Data & Messaging' },
      items: ['MongoDB', 'Redis', 'SQL Server', 'Azure Service Bus', 'RabbitMQ'],
    },
    {
      id: 'devops',
      label: { pt: 'DevOps & Observabilidade', en: 'DevOps & Observability' },
      items: ['Docker', 'Kubernetes', 'Azure DevOps', 'CI/CD', 'Git', 'Datadog'],
    },
    {
      id: 'ai',
      label: { pt: 'IA & Produto', en: 'AI & Product' },
      items: ['Claude Code', 'Gemini (Antigravity)', 'Scrum', 'User Stories', 'Backlog Management'],
    },
  ] satisfies StackBranch[],
};
