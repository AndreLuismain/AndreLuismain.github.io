export type Language = 'pt' | 'en';

export type SectionId =
  | 'home'
  | 'sobre'
  | 'projetos'
  | 'experiencia'
  | 'formacao'
  | 'contato';

export type TermKey =
  | 'FAPESP'
  | 'ICMC-USP'
  | 'ANEEL'
  | 'CREAS'
  | 'Pellegrino'
  | 'SENAI';

export interface TermPopupContent {
  label: string;
  fullName: string;
  badge: string;
  description: string;
}

export interface HeroStatItem {
  value: string;
  label: string;
  icon: 'graduation' | 'code' | 'layers' | 'network' | 'database';
}

export interface TerminalLine {
  prompt?: string;
  text: string;
  tone?: 'cmd' | 'info' | 'success' | 'accent' | 'muted';
}

export interface FeaturedProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  terminalTitle: string;
  terminalLines: TerminalLine[];
  terminalStatus: string;
}

export interface OtherProjectItem {
  title: string;
  description: string;
  stack: string[];
  repoUrl: string;
}

export interface MonorepoProjectItem {
  code: string;
  title: string;
  description: string;
  stack: string[];
  repoUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  institution: string;
  institutionTerm: TermKey;
  period: string;
  icon: 'flask' | 'briefcase' | 'building';
  descriptionParts: Array<string | { term: TermKey; label?: string }>;
  skills: string[];
  current?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  institutionTerm: TermKey;
  location: string;
  period: string;
  icon: 'graduation' | 'network';
  descriptionParts: Array<string | { term: TermKey; label?: string }>;
  highlights: string[];
}

export interface TechGlowStyle {
  accent: string;
  border: string;
  bg: string;
  text: string;
  shadow: string;
}

export const CONTACTS = {
  brand: 'andreluis.dev',
  shortName: 'André Luís',
  fullName: 'André Luís da Silva Souza',
  githubUrl: 'https://github.com/AndreLuismain',
  githubHandle: 'github.com/AndreLuismain',
  linkedinUrl: 'https://www.linkedin.com/in/andr%C3%A9-lu%C3%ADs-main/',
  linkedinHandle: 'linkedin.com/in/andré-luís-main',
  email: 'andreluis.souza@usp.br',
  avatarPath: './avatar.jpg',
  resumePdfs: {
    pt: './cv-pt.pdf',
    en: './cv-en.pdf',
  },
  copyrightYear: 2026,
} as const;

/**
 * Cores oficiais para o efeito de glow/blur nos badges de tecnologia no hover.
 * Para tags gerais (competências não-tecnológicas), usa destaque areia/dourado.
 */
export function getTechGlowStyle(tech: string): TechGlowStyle {
  const key = tech.toLowerCase();

  if (key.includes('java')) {
    return {
      accent: '#F89820',
      border: 'rgba(248, 152, 32, 0.75)',
      bg: 'rgba(248, 152, 32, 0.14)',
      text: '#FDBA74',
      shadow: '0 0 18px rgba(248, 152, 32, 0.45), inset 0 0 10px rgba(248, 152, 32, 0.16)',
    };
  }
  if (key.includes('spring') || key.includes('webflux') || key.includes('reactor')) {
    return {
      accent: '#6DB33F',
      border: 'rgba(109, 179, 63, 0.75)',
      bg: 'rgba(109, 179, 63, 0.14)',
      text: '#A7F3D0',
      shadow: '0 0 18px rgba(109, 179, 63, 0.45), inset 0 0 10px rgba(109, 179, 63, 0.16)',
    };
  }
  if (key.includes('postgres') || key.includes('jsonb') || key.includes('jpa') || key.includes('flyway') || key.includes('sql')) {
    return {
      accent: '#60A5FA',
      border: 'rgba(96, 165, 250, 0.75)',
      bg: 'rgba(51, 103, 145, 0.25)',
      text: '#93C5FD',
      shadow: '0 0 18px rgba(96, 165, 250, 0.48), inset 0 0 10px rgba(51, 103, 145, 0.22)',
    };
  }
  if (key.includes('docker')) {
    return {
      accent: '#2496ED',
      border: 'rgba(36, 150, 237, 0.75)',
      bg: 'rgba(36, 150, 237, 0.15)',
      text: '#7DD3FC',
      shadow: '0 0 18px rgba(36, 150, 237, 0.48), inset 0 0 10px rgba(36, 150, 237, 0.18)',
    };
  }
  if (key.includes('llm') || key.includes('ia') || key.includes('ai') || key.includes('sha-256')) {
    return {
      accent: '#A855F7',
      border: 'rgba(168, 85, 247, 0.75)',
      bg: 'rgba(168, 85, 247, 0.15)',
      text: '#D8B4FE',
      shadow: '0 0 18px rgba(168, 85, 247, 0.48), inset 0 0 10px rgba(168, 85, 247, 0.18)',
    };
  }
  if (key.includes('c#') || key.includes('unity')) {
    return {
      accent: '#9B59B6',
      border: 'rgba(155, 89, 182, 0.75)',
      bg: 'rgba(155, 89, 182, 0.16)',
      text: '#E9D5FF',
      shadow: '0 0 18px rgba(155, 89, 182, 0.48), inset 0 0 10px rgba(155, 89, 182, 0.18)',
    };
  }
  if (key.includes('assembly') || key === 'c' || key.includes('c11') || key.includes('rest') || key.includes('streams') || key.includes('csv')) {
    return {
      accent: '#38BDF8',
      border: 'rgba(56, 189, 248, 0.75)',
      bg: 'rgba(56, 189, 248, 0.14)',
      text: '#BAE6FD',
      shadow: '0 0 18px rgba(56, 189, 248, 0.48), inset 0 0 10px rgba(56, 189, 248, 0.18)',
    };
  }
  if (key.includes('powershell') || key.includes('active directory') || key.includes('ldap') || key.includes('redes') || key.includes('network')) {
    return {
      accent: '#2563EB',
      border: 'rgba(37, 99, 235, 0.8)',
      bg: 'rgba(37, 99, 235, 0.18)',
      text: '#93C5FD',
      shadow: '0 0 18px rgba(37, 99, 235, 0.52), inset 0 0 10px rgba(37, 99, 235, 0.2)',
    };
  }

  // Soft sand & gold glow for general / soft-skill badges
  return {
    accent: '#D6B98C',
    border: 'rgba(214, 185, 140, 0.65)',
    bg: 'rgba(214, 185, 140, 0.14)',
    text: '#F2DFB6',
    shadow: '0 0 16px rgba(214, 185, 140, 0.35), inset 0 0 8px rgba(214, 185, 140, 0.14)',
  };
}

export interface PortfolioTranslation {
  nav: Record<SectionId, string>;
  sidebar: {
    subtitle: string;
    socialsLabel: string;
    viewResume: string;
    collapse: string;
    expand: string;
  };
  resumeModal: {
    title: string;
    subtitle: string;
    summaryTitle: string;
    summary: string;
    experienceTitle: string;
    educationTitle: string;
    stackTitle: string;
    stackItems: string[];
    printButton: string;
    closeButton: string;
  };
  hero: {
    availability: string;
    greeting: string;
    roles: string[];
    description: string;
    primaryCta: string;
    secondaryCta: string;
    resumeCta: string;
    copyEmailLabel: string;
    copiedLabel: string;
    stats: HeroStatItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    hint: string;
    stats: { label: string; value: string }[];
  };
  terms: Record<TermKey, TermPopupContent>;
  projects: {
    eyebrow: string;
    title: string;
    viewGithub: string;
    details: string;
    closeModal: string;
    architectureTitle: string;
    stackTitle: string;
    otherTitle: string;
    viewMore: string;
    monoModalEyebrow: string;
    monoModalTitle: string;
    monoModalDescription: string;
    monoModalFooterCta: string;
    monoRepoUrl: string;
    featured: FeaturedProjectItem[];
    others: OtherProjectItem[];
    monorepoProjects: MonorepoProjectItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  education: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: EducationItem[];
  };
  contact: {
    eyebrow: string;
    phrases: string[];
    subtitle: string;
    emailLabel: string;
    copyButton: string;
    copiedButton: string;
    location: string;
    builtWith: string;
  };
}

export const TRANSLATIONS: Record<Language, PortfolioTranslation> = {
  pt: {
    nav: {
      home: 'Home',
      sobre: 'Sobre',
      projetos: 'Projetos',
      experiencia: 'Experiência',
      formacao: 'Formação',
      contato: 'Contato',
    },
    sidebar: {
      subtitle: 'Backend & IA Dev',
      socialsLabel: 'SOCIALS',
      viewResume: 'Ver Currículo',
      collapse: 'Recolher',
      expand: 'Expandir',
    },
    resumeModal: {
      title: 'Currículo Resumido',
      subtitle: 'Engenharia Backend (Java 21) · Arquitetura de Dados · Agentes de IA',
      summaryTitle: 'Perfil',
      summary:
        'Graduando em Sistemas de Informação no ICMC-USP (São Carlos), pesquisador de Iniciação Científica (Bolsista FAPESP) em bancos de dados híbridos para auditoria regulatória da ANEEL e Técnico em Redes de Computadores pelo SENAI.',
      experienceTitle: 'Experiência & Pesquisa',
      educationTitle: 'Formação',
      stackTitle: 'Principais Tecnologias',
      stackItems: [
        'Java 21',
        'Spring Boot 3',
        'Spring WebFlux',
        'PostgreSQL / JSONB',
        'Docker',
        'LLMs',
        'PowerShell',
        'C',
      ],
      printButton: 'Imprimir / Salvar PDF',
      closeButton: 'Fechar',
    },
    hero: {
      availability: 'Disponível para Estágio / Dev Júnior',
      greeting: 'Olá, eu sou',
      roles: [
        'Estudante da USP (ICMC)',
        'Desenvolvedor Backend Java',
        'Engenheiro de Agentes de IA',
        'Pesquisador FAPESP',
      ],
      description:
        'Construo APIs resilientes em Java 21 & Spring Boot, arquiteturas de dados híbridas em PostgreSQL/JSONB e serviços inteligentes integrados a LLMs.',
      primaryCta: 'Ver Projetos',
      secondaryCta: 'GitHub',
      resumeCta: 'Ver Currículo',
      copyEmailLabel: 'Copiar e-mail',
      copiedLabel: 'Copiado!',
      stats: [
        { value: 'ICMC-USP', label: 'Bacharelado em Sistemas de Informação', icon: 'graduation' },
        { value: '15+ Projetos', label: 'APIs Java, IA & Sistemas', icon: 'layers' },
        { value: 'Técnico em Redes', label: 'Formado pelo SENAI', icon: 'network' },
        { value: 'Pesquisador de Dados', label: 'Bolsista FAPESP · ICMC-USP', icon: 'database' },
      ],
    },
    about: {
      eyebrow: '01 · Sobre Mim',
      title: 'Engenharia sólida, pesquisa aplicada e vivência prática',
      hint: 'Passe o mouse ou clique nos termos destacados em dourado para ver o contexto',
      stats: [
        { label: 'Foco Principal', value: 'Java 21 · Spring Boot · Dados' },
        { label: 'Pesquisa Científica', value: 'Bolsista FAPESP · ICMC-USP' },
        { label: 'Base Técnica', value: 'BSI USP + Técnico em Redes' },
      ],
    },
    terms: {
      FAPESP: {
        label: 'FAPESP',
        fullName: 'Fundação de Amparo à Pesquisa do Estado de São Paulo',
        badge: 'Fomento de Alta Seletividade',
        description:
          'Uma das agências de fomento científico mais rigorosas e prestigiadas da América Latina. A bolsa de Iniciação Científica é altamente competitiva, concedida após avaliação criteriosa de mérito acadêmico e relevância técnica do projeto.',
      },
      'ICMC-USP': {
        label: 'ICMC-USP',
        fullName: 'Instituto de Ciências Matemáticas e de Computação — USP',
        badge: 'Referência na América Latina',
        description:
          'Localizado em São Carlos, o ICMC pertence à Universidade de São Paulo — frequentemente ranqueada como a melhor universidade da América Latina, com ingresso altamente disputado e forte rigor em Computação e Matemática.',
      },
      ANEEL: {
        label: 'ANEEL',
        fullName: 'Agência Nacional de Energia Elétrica',
        badge: 'Regulação & Dados Críticos',
        description:
          'Órgão regulador do setor elétrico brasileiro. A auditoria de bases como MCSE/MCPSE e BDGD envolve grande volume de dados híbridos (contábeis e geográficos) e regras regulatórias estritas.',
      },
      Pellegrino: {
        label: 'Pellegrino',
        fullName: 'Pellegrino Autopeças e Motopeças',
        badge: 'Vivência Corporativa Nacional',
        description:
          'Uma das maiores e mais tradicionais distribuidoras de autopeças e motopeças do Brasil. Atuação prática em ambiente corporativo estruturado com foco em disciplina operacional, organização administrativa e trabalho em equipe.',
      },
      CREAS: {
        label: 'CREAS',
        fullName: 'Centro de Referência Especializado de Assistência Social',
        badge: 'Atendimento Público Especializado',
        description:
          'Unidade pública voltada ao atendimento especializado em situações de alta complexidade social, onde o atendimento ao público exige responsabilidade, escuta ativa, comunicação assertiva e agilidade em encaminhamentos.',
      },
      SENAI: {
        label: 'SENAI',
        fullName: 'Serviço Nacional de Aprendizagem Industrial',
        badge: 'Ensino Técnico de Excelência',
        description:
          'Referência nacional em ensino técnico industrial e de tecnologia, com forte carga prática em infraestrutura de redes, roteamento/switching, servidores Linux/Windows Server e segurança de perímetro.',
      },
    },
    projects: {
      eyebrow: '02 · Projetos',
      title: 'Sistemas & Arquitetura em Destaque',
      viewGithub: 'Ver no GitHub',
      details: 'Detalhes',
      closeModal: 'Fechar',
      architectureTitle: 'Decisões de Arquitetura',
      stackTitle: 'Stack & Tecnologias',
      otherTitle: 'Outros Projetos & Fundamentos',
      viewMore: 'Ver mais',
      monoModalEyebrow: 'Monorepositório · AndreLuismain/Java-Projects',
      monoModalTitle: 'Catálogo Java 21, Spring Boot & Agentes de IA',
      monoModalDescription:
        'Microsserviços, APIs REST, engines concorrentes e agentes de IA desenvolvidos com foco em consistência transacional, segurança e arquitetura limpa.',
      monoModalFooterCta: 'Ver repositório completo no GitHub',
      monoRepoUrl: 'https://github.com/AndreLuismain/Java-Projects',
      featured: [
        {
          id: 'ic-aneel-hybrid-database',
          title: 'Arquitetura de Dados Híbrida — Setor Elétrico (IC FAPESP)',
          category: 'Pesquisa & Arquitetura de Dados',
          description:
            'Banco multimodelo em PostgreSQL 15+ unificando tabelas relacionais contábeis (MCSE/MCPSE) com documentos geográficos BDGD em JSONB com índices GIN para auditoria regulatória da ANEEL.',
          highlights: [
            'Modelagem híbrida PostgreSQL 15+: integridade relacional ACID para registros contábeis MCSE/MCPSE combinada a colunas JSONB com índice GIN (jsonb_path_ops) para ativos geográficos da BDGD.',
            'Pipeline ETL em streaming com Java 21 (Jackson JsonParser) para ingestão eficiente de grandes volumes sem explosão de memória heap.',
            'API REST em Spring Boot 3 com documentação OpenAPI/Swagger, dashboard web analítico e ambiente reprodutível via Docker Compose.',
          ],
          stack: ['Java 21', 'Spring Boot 3', 'PostgreSQL / JSONB', 'Docker'],
          repoUrl: 'https://github.com/AndreLuismain/ic-aneel-hybrid-database',
          terminalTitle: 'ic-aneel-etl — postgres-hybrid',
          terminalLines: [
            { prompt: '$', text: 'java -jar aneel-etl.jar --source=bdgd.json --stream', tone: 'cmd' },
            { text: 'INDEX gin_bdgd_attrs ON ativos USING GIN (payload jsonb_path_ops)', tone: 'accent' },
            { text: '[OK] MCSE/MCPSE + BDGD reconciliados (0 violações ACID)', tone: 'success' },
          ],
          terminalStatus: 'PostgreSQL 15+ · GIN Index · Streaming ETL',
        },
        {
          id: 'simulador-transacoes-pix',
          title: 'Simulador de Transações Pix',
          category: 'Backend & Sistemas Distribuídos',
          description:
            'Motor financeiro em centavos inteiros com prevenção determinística de deadlocks (SELECT FOR UPDATE ordenado por UUID), Append-Only Ledger, Transactional Outbox e idempotência.',
          highlights: [
            'Aritmética exata em centavos inteiros (Long) eliminando erros de ponto flutuante em liquidações financeiras.',
            'Prevenção determinística de deadlocks via ordenação lexicográfica de UUIDs antes de adquirir bloqueios pessimistas (SELECT FOR UPDATE).',
            'Livro-razão imutável (Append-Only Ledger) de soma zero, padrão Transactional Outbox e deduplicação via cabeçalho Idempotency-Key.',
          ],
          stack: ['Java 21', 'Spring Boot 3', 'JPA / Flyway', 'PostgreSQL'],
          repoUrl: 'https://github.com/AndreLuismain/Java-Projects/tree/main/08-simulador-transacoes-pix',
          terminalTitle: 'pix-engine — deadlock-free',
          terminalLines: [
            { prompt: '$', text: 'POST /api/v1/pix/transfers  Idempotency-Key: 9f4c-82a1', tone: 'cmd' },
            { text: 'LOCK ORDER: uuid_min -> uuid_max (SELECT FOR UPDATE)', tone: 'accent' },
            { text: '[201 CREATED] Ledger Δ=0 · Outbox event enqueued', tone: 'success' },
          ],
          terminalStatus: 'ACID · Append-Only Ledger · Outbox Pattern',
        },
        {
          id: 'api-gateway-agentes',
          title: 'API Gateway Reativo de Agentes de IA',
          category: 'Engenharia de IA & Reatividade',
          description:
            'Gateway não-bloqueante em Spring WebFlux com Rate Limiting Token Bucket em memória (HTTP 429 + Retry-After), classificador de complexidade de prompts e X-Correlation-Id.',
          highlights: [
            'Arquitetura 100% não-bloqueante com Spring WebFlux e Project Reactor voltada para alta concorrência em chamadas a modelos de linguagem.',
            'Rate Limiting concorrente em memória baseado no algoritmo Token Bucket retornando HTTP 429 com cabeçalho Retry-After.',
            'Classificador determinístico de complexidade de prompts (rota FAST vs. ROBUST) e rastreamento distribuído via X-Correlation-Id.',
          ],
          stack: ['Java 21', 'Spring WebFlux', 'Project Reactor', 'LLMs'],
          repoUrl: 'https://github.com/AndreLuismain/Java-Projects/tree/main/09-api-gateway-agentes',
          terminalTitle: 'ai-gateway — webflux-reactive',
          terminalLines: [
            { prompt: '$', text: 'POST /v1/agents/route  X-Correlation-Id: req-7a3e', tone: 'cmd' },
            { text: 'TOKEN_BUCKET: 18/20 tokens · complexity=ROBUST -> LLM_PRO', tone: 'accent' },
            { text: '[200 OK] Non-blocking Mono<AgentResponse> in 14ms overhead', tone: 'success' },
          ],
          terminalStatus: 'Token Bucket · HTTP 429 · Reactive Netty',
        },
        {
          id: 'agente-documentador-legado',
          title: 'Agente Documentador de Código Legado',
          category: 'Agentes de IA & Segurança',
          description:
            'Análise estática e geração automática de documentação para código legado (COBOL, Pascal, C, Java) com proteção anti-path traversal, sanitização de segredos e cache SHA-256.',
          highlights: [
            'Pipeline seguro para leitura de arquivos legados (COBOL, Pascal, C, Java) com validação canônica contra ataques de path traversal.',
            'Sanitização automática de credenciais, chaves de API e tokens sensíveis antes do envio de trechos ao provedor de LLM.',
            'Cache determinístico indexado por hash SHA-256 do conteúdo e versão do prompt, reduzindo latência e custo de inferência.',
          ],
          stack: ['Java 21', 'Spring Boot 3', 'SHA-256', 'LLMs'],
          repoUrl: 'https://github.com/AndreLuismain/Java-Projects/tree/main/10-agente-documentador-legado',
          terminalTitle: 'legacy-doc-agent — security-first',
          terminalLines: [
            { prompt: '$', text: 'POST /api/v1/analyze  file=folha_pagamento.cob', tone: 'cmd' },
            { text: 'SANITIZER: 0 secrets leaked · path_traversal=BLOCKED', tone: 'accent' },
            { text: '[CACHE HIT] sha256:8e4f...c91a -> Docs Markdown ready', tone: 'success' },
          ],
          terminalStatus: 'Anti-Path Traversal · Secret Redaction · SHA-256',
        },
      ],
      others: [
        {
          title: 'Monorepositório Java-Projects (11 projetos)',
          description:
            'Coleção de microsserviços, APIs REST e agentes de IA em Java 21 e Spring Boot 3.',
          stack: ['Java 21', 'Spring Boot 3', 'LLMs'],
          repoUrl: 'https://github.com/AndreLuismain/Java-Projects',
        },
        {
          title: 'Motor de Recomendação de Pesquisas IC',
          description:
            'Pipeline ETL com deduplicação SHA-256 e ranqueamento híbrido (70% determinístico + 30% semântico via LLM).',
          stack: ['Java 21', 'Spring Boot 3', 'LLMs'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/11-motor-recomendacao-pesquisas',
        },
        {
          title: 'Analisador de Editais de IC (Anti-SSRF)',
          description:
            'Coleta automatizada com proteção anti-SSRF, rate limiting por domínio e extração estruturada via Gemini API.',
          stack: ['Java 21', 'WebFlux', 'PostgreSQL'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/analisador-editais-ic',
        },
        {
          title: 'Automação Active Directory (PowerShell & Java LDAP)',
          description:
            'Provisionamento em lote de OUs/usuários, endurecimento via GPO e módulo de consulta LDAP/JNDI em Java.',
          stack: ['PowerShell', 'Active Directory', 'Java 21'],
          repoUrl:
            'https://github.com/AndreLuismain/senai-security-active-directory',
        },
      ],
      monorepoProjects: [
        {
          code: '08',
          title: 'Simulador de Transações Pix',
          description:
            'Motor financeiro em centavos inteiros com prevenção de deadlocks (SELECT FOR UPDATE ordenado por UUID), Append-Only Ledger, Transactional Outbox e idempotência.',
          stack: ['Java 21', 'Spring Boot 3', 'JPA', 'Flyway', 'PostgreSQL'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/08-simulador-transacoes-pix',
        },
        {
          code: '09',
          title: 'API Gateway Reativo de Agentes',
          description:
            'Gateway não-bloqueante em WebFlux com Token Bucket Rate Limiting, classificador de complexidade de prompts (FAST vs. ROBUST) e X-Correlation-Id.',
          stack: ['Java 21', 'Spring WebFlux', 'Project Reactor'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/09-api-gateway-agentes',
        },
        {
          code: '10',
          title: 'Agente Documentador de Código Legado',
          description:
            'Análise estática e documentação automática (COBOL, Pascal, C, Java) com defesa contra path traversal, sanitização de credenciais e cache SHA-256.',
          stack: ['Java 21', 'Spring Boot 3', 'SHA-256', 'REST'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/10-agente-documentador-legado',
        },
        {
          code: '11',
          title: 'Motor de Recomendação de Pesquisas IC',
          description:
            'Pipeline ETL com deduplicação por hash SHA-256 e ranqueamento híbrido (determinístico + semântico via LLM) com fallback.',
          stack: ['Java 21', 'Spring Boot 3', 'JPA', 'PostgreSQL'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/11-motor-recomendacao-pesquisas',
        },
        {
          code: '07',
          title: 'Agendamento de Laboratórios e Salas',
          description:
            'Controle de concorrência pessimista (PESSIMISTIC_WRITE) contra double-booking, interseção temporal e exportação em CSV.',
          stack: ['Java 21', 'Spring Boot 3', 'JPA', 'Flyway'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/07-agendamento-laboratorios-salas',
        },
        {
          code: '06',
          title: 'API de Orquestração de Relatórios IC',
          description:
            'Ingestão idempotente de apontamentos semanais, classificação de esforço via Agente LLM com fallback heurístico e geração em Markdown.',
          stack: ['Java 21', 'Spring Boot 3', 'JPA', 'Flyway'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/06-api-orquestracao-relatorios-ic',
        },
        {
          code: '05',
          title: 'Analisador de Editais de IC',
          description:
            'Coleta automatizada com defesa anti-SSRF, Rate Limiting por domínio, processamento assíncrono (@Async) e extração via Gemini API.',
          stack: ['Java 21', 'Spring Boot 3', 'WebFlux', 'PostgreSQL'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/analisador-editais-ic',
        },
        {
          code: '04',
          title: 'API de Gerenciamento de Obras Elétricas',
          description:
            'API RESTful em camadas para controle de cronograma e orçamento de obras elétricas com PostgreSQL via Docker Compose.',
          stack: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'Docker'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/04%20API%20Gerenciamento%20Obras',
        },
        {
          code: '03',
          title: 'Analisador de Dados ANEEL',
          description:
            'Processamento analítico em memória de CSVs regulatórios do setor elétrico com Java Streams API e precisão BigDecimal.',
          stack: ['Java 21', 'Streams API', 'CSV'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/03%20Analisador%20Dados%20Aneel',
        },
      ],
    },
    experience: {
      eyebrow: '03 · Experiência',
      title: 'Pesquisa & Trajetória Profissional',
      subtitle:
        'Pesquisa científica financiada pela FAPESP somada à experiência corporativa na Pellegrino e atendimento público no CREAS.',
      items: [
        {
          id: 'ic-fapesp',
          role: 'Pesquisador de Iniciação Científica (Bolsista FAPESP)',
          institution: 'ICMC-USP',
          institutionTerm: 'ICMC-USP',
          period: '2026 – Atual',
          icon: 'flask',
          current: true,
          descriptionParts: [
            'Pesquisa financiada pela ',
            { term: 'FAPESP' },
            ' sob orientação do Prof. Dr. Danilo Hernane Spatti, investigando arquiteturas de bancos de dados híbridos e persistência multimodelo em PostgreSQL 15+ — combinando tabelas relacionais contábeis (MCSE/MCPSE) com dados geográficos semiestruturados da BDGD em JSONB e índices invertidos GIN. Aplicada à auditoria de conformidade regulatória e Revisão Tarifária Periódica da ',
            { term: 'ANEEL' },
            ' no setor elétrico, inclui o desenvolvimento de um pipeline ETL em streaming com Java 21 (Jackson Streaming API + Hibernate) e API REST em Spring Boot 3.',
          ],
          skills: ['Java 21', 'Spring Boot 3', 'PostgreSQL / JSONB', 'Docker'],
        },
        {
          id: 'pellegrino',
          role: 'Jovem Aprendiz (Assistente Geral)',
          institution: 'Pellegrino Autopeças e Motopeças',
          institutionTerm: 'Pellegrino',
          period: 'abr. de 2023 – fev. de 2024 · 11 meses · Varginha, MG',
          icon: 'briefcase',
          descriptionParts: [
            'Atuação presencial em meio período como assistente geral na ',
            { term: 'Pellegrino' },
            ', apoiando rotinas operacionais, organização administrativa e trabalho em equipe em uma das maiores distribuidoras de autopeças e motopeças do país.',
          ],
          skills: ['Rotinas Operacionais', 'Organização Administrativa', 'Trabalho em Equipe'],
        },
        {
          id: 'creas',
          role: 'Jovem Aprendiz (Atendimento e Encaminhamento)',
          institution: 'CREAS',
          institutionTerm: 'CREAS',
          period: 'fev. de 2021 – nov. de 2021 · 10 meses · Varginha, MG',
          icon: 'building',
          descriptionParts: [
            'Atendimento ao público e encaminhamento de demandas no ',
            { term: 'CREAS' },
            ' (Centro de Referência Especializado de Assistência Social), desenvolvendo comunicação clara, escuta ativa, empatia e organização de processos.',
          ],
          skills: ['Atendimento ao Público', 'Escuta Ativa', 'Organização de Processos'],
        },
      ],
    },
    education: {
      eyebrow: '04 · Formação',
      title: 'Formação Acadêmica & Técnica',
      subtitle:
        'Combinação de base teórica forte em Computação na USP com formação técnica prática em Redes.',
      items: [
        {
          id: 'bsi-usp',
          degree: 'Bacharelado em Sistemas de Informação (BSI)',
          institution: 'ICMC-USP (São Carlos)',
          institutionTerm: 'ICMC-USP',
          location: 'São Carlos, SP',
          period: '2025 – 2029',
          icon: 'graduation',
          descriptionParts: [
            'Graduação em andamento no ',
            { term: 'ICMC-USP' },
            ', com foco em Engenharia de Software, Bancos de Dados, Algoritmos, Estruturas de Dados e Sistemas Distribuídos, atuando também em Iniciação Científica pela ',
            { term: 'FAPESP' },
            '.',
          ],
          highlights: ['Java 21', 'PostgreSQL', 'C', 'Assembly'],
        },
        {
          id: 'senai-redes',
          degree: 'Técnico em Redes de Computadores',
          institution: 'SENAI (Varginha-MG)',
          institutionTerm: 'SENAI',
          location: 'Varginha, MG',
          period: 'Concluído',
          icon: 'network',
          descriptionParts: [
            'Formação técnica concluída no ',
            { term: 'SENAI' },
            ', cobrindo infraestrutura física e lógica de redes, roteamento/switching, servidores Linux e Windows Server, Active Directory e segurança de perímetro.',
          ],
          highlights: ['Active Directory', 'PowerShell', 'Docker', 'Redes'],
        },
      ],
    },
    contact: {
      eyebrow: '05 · Contato',
      phrases: [
        'Vamos aplicar IA no seu negócio?',
        'Me mande uma mensagem!',
        'Vamos construir algo juntos?',
      ],
      subtitle:
        'Aberto a oportunidades de Estágio e Desenvolvedor Júnior em Engenharia Backend (Java), Arquitetura de Dados e Agentes de IA.',
      emailLabel: 'E-mail',
      copyButton: 'Copiar',
      copiedButton: 'Copiado!',
      location: 'São Carlos, SP · ICMC-USP',
      builtWith:
        'Inteligência Artificial · LLMs · Engenharia Backend · Arquitetura Inteligente',
    },
  },
  en: {
    nav: {
      home: 'Home',
      sobre: 'About',
      projetos: 'Projects',
      experiencia: 'Experience',
      formacao: 'Education',
      contato: 'Contact',
    },
    sidebar: {
      subtitle: 'Backend & AI Dev',
      socialsLabel: 'SOCIALS',
      viewResume: 'View Resume',
      collapse: 'Collapse',
      expand: 'Expand',
    },
    resumeModal: {
      title: 'Executive Resume',
      subtitle: 'Backend Engineering (Java 21) · Data Architecture · AI Agents',
      summaryTitle: 'Profile',
      summary:
        'Information Systems undergraduate at ICMC-USP (São Carlos), FAPESP Undergraduate Research Scholar building hybrid PostgreSQL/JSONB architectures for ANEEL compliance auditing, and SENAI Computer Networks graduate.',
      experienceTitle: 'Experience & Research',
      educationTitle: 'Education',
      stackTitle: 'Core Technologies',
      stackItems: [
        'Java 21',
        'Spring Boot 3',
        'Spring WebFlux',
        'PostgreSQL / JSONB',
        'Docker',
        'LLMs',
        'PowerShell',
        'C',
      ],
      printButton: 'Print / Save PDF',
      closeButton: 'Close',
    },
    hero: {
      availability: 'Open to Internships / Junior Backend Roles',
      greeting: "Hello World, I'm",
      roles: [
        'USP Student (ICMC)',
        'Java Backend Developer',
        'AI Agents Developer',
        'FAPESP Researcher',
      ],
      description:
        'I build resilient Java 21 & Spring Boot APIs, hybrid PostgreSQL/JSONB data architectures, and production-minded services integrated with LLMs.',
      primaryCta: 'View Projects',
      secondaryCta: 'GitHub',
      resumeCta: 'View Resume',
      copyEmailLabel: 'Copy email',
      copiedLabel: 'Copied!',
      stats: [
        { value: 'ICMC-USP', label: 'B.Sc. in Information Systems', icon: 'graduation' },
        { value: '15+ Projects', label: 'Java APIs, AI & Systems', icon: 'layers' },
        { value: 'Network Technician', label: 'SENAI Graduate', icon: 'network' },
        { value: 'Data Researcher', label: 'FAPESP Scholar · ICMC-USP', icon: 'database' },
      ],
    },
    about: {
      eyebrow: '01 · About Me',
      title: 'Solid engineering, applied research, and practical execution',
      hint: 'Hover or click the gold highlighted terms to explore context & selectivity',
      stats: [
        { label: 'Core Focus', value: 'Java 21 · Spring Boot · Data' },
        { label: 'Scientific Research', value: 'FAPESP Scholar · ICMC-USP' },
        { label: 'Technical Foundation', value: 'B.S. USP + Network Tech' },
      ],
    },
    terms: {
      FAPESP: {
        label: 'FAPESP',
        fullName: 'São Paulo Research Foundation',
        badge: 'Highly Selective Research Grant',
        description:
          'One of the most rigorous and prestigious scientific funding agencies in Latin America. Its Undergraduate Research fellowship is highly competitive, awarded after strict peer review of academic merit and technical impact.',
      },
      'ICMC-USP': {
        label: 'ICMC-USP',
        fullName: 'Institute of Mathematical and Computer Sciences — USP',
        badge: 'Top University in Latin America',
        description:
          'Based in São Carlos, ICMC is part of the University of São Paulo — consistently ranked #1 in Latin America, featuring highly competitive admission and deep rigor in Computer Science and Mathematics.',
      },
      ANEEL: {
        label: 'ANEEL',
        fullName: 'Brazilian Electricity Regulatory Agency',
        badge: 'Critical Regulatory Data',
        description:
          'The federal regulator of Brazil’s power sector. Auditing datasets such as MCSE/MCPSE and BDGD involves high-volume hybrid relational/geospatial data under strict regulatory compliance.',
      },
      Pellegrino: {
        label: 'Pellegrino',
        fullName: 'Pellegrino Auto & Motorcycle Parts',
        badge: 'National Corporate Experience',
        description:
          'One of the largest and most established automotive and motorcycle parts distributors in Brazil — providing real corporate experience centered on operational discipline, administrative organization, and teamwork.',
      },
      CREAS: {
        label: 'CREAS',
        fullName: 'Specialized Reference Center for Social Assistance',
        badge: 'Specialized Public Service',
        description:
          'A public unit dedicated to specialized support for high-complexity social cases, where front-desk public service demands high responsibility, active listening, assertive communication, and swift case routing.',
      },
      SENAI: {
        label: 'SENAI',
        fullName: 'National Service for Industrial Training',
        badge: 'Premier Technical Education',
        description:
          'Brazil’s leading technical education institution, known for intensive hands-on training in computer networks, routing/switching, Linux & Windows Server administration, and perimeter security.',
      },
    },
    projects: {
      eyebrow: '02 · Projects',
      title: 'Featured Systems & Architecture',
      viewGithub: 'View on GitHub',
      details: 'Details',
      closeModal: 'Close',
      architectureTitle: 'Architectural Decisions',
      stackTitle: 'Stack & Technologies',
      otherTitle: 'Other Projects & CS Fundamentals',
      viewMore: 'View more',
      monoModalEyebrow: 'Monorepo · AndreLuismain/Java-Projects',
      monoModalTitle: 'Java 21, Spring Boot & AI Agents Catalog',
      monoModalDescription:
        'Microservices, REST APIs, concurrent engines, and AI agents built around transactional consistency, security, and clean architecture.',
      monoModalFooterCta: 'View full repository on GitHub',
      monoRepoUrl: 'https://github.com/AndreLuismain/Java-Projects',
      featured: [
        {
          id: 'ic-aneel-hybrid-database',
          title: 'Hybrid Data Architecture — Power Sector (FAPESP Research)',
          category: 'Research & Data Architecture',
          description:
            'Multi-model PostgreSQL 15+ database unifying relational accounting tables (MCSE/MCPSE) with semi-structured BDGD geospatial JSONB documents indexed via GIN for ANEEL compliance auditing.',
          highlights: [
            'Hybrid PostgreSQL 15+ modeling: strict relational ACID integrity for MCSE/MCPSE accounting paired with GIN-indexed JSONB (jsonb_path_ops) for semi-structured BDGD grid assets.',
            'Streaming Java 21 ETL pipeline (Jackson JsonParser) designed for memory-bounded ingestion of large regulatory datasets.',
            'Spring Boot 3 REST API with OpenAPI/Swagger documentation, interactive analytical dashboard, and reproducible Docker Compose setup.',
          ],
          stack: ['Java 21', 'Spring Boot 3', 'PostgreSQL / JSONB', 'Docker'],
          repoUrl: 'https://github.com/AndreLuismain/ic-aneel-hybrid-database',
          terminalTitle: 'ic-aneel-etl — postgres-hybrid',
          terminalLines: [
            { prompt: '$', text: 'java -jar aneel-etl.jar --source=bdgd.json --stream', tone: 'cmd' },
            { text: 'INDEX gin_bdgd_attrs ON assets USING GIN (payload jsonb_path_ops)', tone: 'accent' },
            { text: '[OK] MCSE/MCPSE + BDGD reconciled (0 ACID violations)', tone: 'success' },
          ],
          terminalStatus: 'PostgreSQL 15+ · GIN Index · Streaming ETL',
        },
        {
          id: 'simulador-transacoes-pix',
          title: 'Pix Instant Payment Simulator',
          category: 'Backend & Distributed Systems',
          description:
            'Integer-cents financial transfer engine with deterministic deadlock prevention (UUID-ordered SELECT FOR UPDATE), Append-Only Ledger, Transactional Outbox, and Idempotency-Key.',
          highlights: [
            'Exact integer-cent arithmetic (Long) eliminating floating-point rounding anomalies across monetary transfers.',
            'Deterministic deadlock prevention via lexicographical UUID sorting prior to pessimistic row locking (SELECT FOR UPDATE).',
            'Zero-sum immutable Append-Only Ledger, Transactional Outbox for fraud events, and idempotent retries via Idempotency-Key.',
          ],
          stack: ['Java 21', 'Spring Boot 3', 'JPA / Flyway', 'PostgreSQL'],
          repoUrl: 'https://github.com/AndreLuismain/Java-Projects/tree/main/08-simulador-transacoes-pix',
          terminalTitle: 'pix-engine — deadlock-free',
          terminalLines: [
            { prompt: '$', text: 'POST /api/v1/pix/transfers  Idempotency-Key: 9f4c-82a1', tone: 'cmd' },
            { text: 'LOCK ORDER: uuid_min -> uuid_max (SELECT FOR UPDATE)', tone: 'accent' },
            { text: '[201 CREATED] Ledger Δ=0 · Outbox event enqueued', tone: 'success' },
          ],
          terminalStatus: 'ACID · Append-Only Ledger · Outbox Pattern',
        },
        {
          id: 'api-gateway-agentes',
          title: 'Reactive AI Agents API Gateway',
          category: 'AI Engineering & Reactive Systems',
          description:
            'Non-blocking Spring WebFlux gateway featuring in-memory Token Bucket rate limiting (HTTP 429 + Retry-After), deterministic prompt complexity routing (FAST vs. ROBUST), and X-Correlation-Id.',
          highlights: [
            'Fully non-blocking reactive stack built on Spring WebFlux and Project Reactor for concurrent LLM orchestration.',
            'Lock-free in-memory Token Bucket rate limiter returning RFC-compliant HTTP 429 responses with Retry-After headers.',
            'Deterministic prompt complexity classifier (FAST vs. ROBUST tier routing) with end-to-end X-Correlation-Id propagation.',
          ],
          stack: ['Java 21', 'Spring WebFlux', 'Project Reactor', 'LLMs'],
          repoUrl: 'https://github.com/AndreLuismain/Java-Projects/tree/main/09-api-gateway-agentes',
          terminalTitle: 'ai-gateway — webflux-reactive',
          terminalLines: [
            { prompt: '$', text: 'POST /v1/agents/route  X-Correlation-Id: req-7a3e', tone: 'cmd' },
            { text: 'TOKEN_BUCKET: 18/20 tokens · complexity=ROBUST -> LLM_PRO', tone: 'accent' },
            { text: '[200 OK] Non-blocking Mono<AgentResponse> in 14ms overhead', tone: 'success' },
          ],
          terminalStatus: 'Token Bucket · HTTP 429 · Reactive Netty',
        },
        {
          id: 'agente-documentador-legado',
          title: 'Legacy Code Documentation Agent',
          category: 'AI Agents & Security',
          description:
            'Static analysis and automated technical documentation service for legacy codebases (COBOL, Pascal, C, Java) with path traversal defense, credential redaction, and SHA-256 inference caching.',
          highlights: [
            'Hardened ingestion pipeline for legacy code (COBOL, Pascal, C, Java) with canonical path validation against path traversal.',
            'Automated credential and secret sanitization before any source snippet leaves the boundary to an external LLM.',
            'Deterministic SHA-256 content + prompt-version cache minimizing redundant inference latency and API cost.',
          ],
          stack: ['Java 21', 'Spring Boot 3', 'SHA-256', 'LLMs'],
          repoUrl: 'https://github.com/AndreLuismain/Java-Projects/tree/main/10-agente-documentador-legado',
          terminalTitle: 'legacy-doc-agent — security-first',
          terminalLines: [
            { prompt: '$', text: 'POST /api/v1/analyze  file=payroll_legacy.cob', tone: 'cmd' },
            { text: 'SANITIZER: 0 secrets leaked · path_traversal=BLOCKED', tone: 'accent' },
            { text: '[CACHE HIT] sha256:8e4f...c91a -> Markdown docs ready', tone: 'success' },
          ],
          terminalStatus: 'Anti-Path Traversal · Secret Redaction · SHA-256',
        },
      ],
      others: [
        {
          title: 'Java-Projects Monorepo (11 projects)',
          description:
            'Collection of microservices, REST APIs, and AI agents built with Java 21 and Spring Boot 3.',
          stack: ['Java 21', 'Spring Boot 3', 'LLMs'],
          repoUrl: 'https://github.com/AndreLuismain/Java-Projects',
        },
        {
          title: 'Research Recommendation Engine',
          description:
            'ETL pipeline with SHA-256 deduplication and hybrid ranking (70% deterministic + 30% semantic via LLM).',
          stack: ['Java 21', 'Spring Boot 3', 'LLMs'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/11-motor-recomendacao-pesquisas',
        },
        {
          title: 'Research Grants Analyzer (Anti-SSRF)',
          description:
            'Automated crawling with anti-SSRF defense, per-domain rate limiting, and structured extraction via Gemini API.',
          stack: ['Java 21', 'WebFlux', 'PostgreSQL'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/analisador-editais-ic',
        },
        {
          title: 'Active Directory Automation (PowerShell & Java LDAP)',
          description:
            'Bulk OU/user provisioning via CSV, GPO security hardening, and a Java LDAP/JNDI directory query module.',
          stack: ['PowerShell', 'Active Directory', 'Java 21'],
          repoUrl:
            'https://github.com/AndreLuismain/senai-security-active-directory',
        },
      ],
      monorepoProjects: [
        {
          code: '08',
          title: 'Pix Instant Payment Simulator',
          description:
            'Integer-cents financial engine with deterministic deadlock prevention (UUID-ordered SELECT FOR UPDATE), Append-Only Ledger, Transactional Outbox, and idempotency.',
          stack: ['Java 21', 'Spring Boot 3', 'JPA', 'Flyway', 'PostgreSQL'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/08-simulador-transacoes-pix',
        },
        {
          code: '09',
          title: 'Reactive AI Agents API Gateway',
          description:
            'Non-blocking Spring WebFlux gateway featuring Token Bucket rate limiting, prompt complexity routing (FAST vs. ROBUST), and X-Correlation-Id.',
          stack: ['Java 21', 'Spring WebFlux', 'Project Reactor'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/09-api-gateway-agentes',
        },
        {
          code: '10',
          title: 'Legacy Code Documentation Agent',
          description:
            'Static analysis and automated docs (COBOL, Pascal, C, Java) with path traversal defense, credential sanitization, and SHA-256 inference cache.',
          stack: ['Java 21', 'Spring Boot 3', 'SHA-256', 'REST'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/10-agente-documentador-legado',
        },
        {
          code: '11',
          title: 'Research Recommendation Engine',
          description:
            'ETL pipeline with SHA-256 hash deduplication and hybrid ranking (deterministic + LLM semantic scoring) with graceful fallback.',
          stack: ['Java 21', 'Spring Boot 3', 'JPA', 'PostgreSQL'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/11-motor-recomendacao-pesquisas',
        },
        {
          code: '07',
          title: 'Lab & Room Concurrent Scheduler',
          description:
            'Pessimistic locking (PESSIMISTIC_WRITE) against double-booking, interval-overlap detection, and analytical CSV export.',
          stack: ['Java 21', 'Spring Boot 3', 'JPA', 'Flyway'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/07-agendamento-laboratorios-salas',
        },
        {
          code: '06',
          title: 'Research Report Orchestration API',
          description:
            'Idempotent ingestion of weekly research logs, LLM-based effort classification with heuristic fallback, and Markdown report compilation.',
          stack: ['Java 21', 'Spring Boot 3', 'JPA', 'Flyway'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/06-api-orquestracao-relatorios-ic',
        },
        {
          code: '05',
          title: 'Research Grants Analyzer',
          description:
            'Automated collector with anti-SSRF protection, per-domain rate limiting, asynchronous processing (@Async), and Gemini API extraction.',
          stack: ['Java 21', 'Spring Boot 3', 'WebFlux', 'PostgreSQL'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/analisador-editais-ic',
        },
        {
          code: '04',
          title: 'Power Grid Works Management API',
          description:
            'Layered RESTful API for electrical infrastructure schedules and budgets backed by containerized PostgreSQL via Docker Compose.',
          stack: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'Docker'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/04%20API%20Gerenciamento%20Obras',
        },
        {
          code: '03',
          title: 'ANEEL Regulatory Data Analyzer',
          description:
            'In-memory analytical processor for power-sector regulatory CSVs using Java Streams API and BigDecimal precision.',
          stack: ['Java 21', 'Streams API', 'CSV'],
          repoUrl:
            'https://github.com/AndreLuismain/Java-Projects/tree/main/03%20Analisador%20Dados%20Aneel',
        },
      ],
    },
    experience: {
      eyebrow: '03 · Experience',
      title: 'Research & Professional Experience',
      subtitle:
        'FAPESP-funded scientific research combined with corporate operations at Pellegrino and specialized public service at CREAS.',
      items: [
        {
          id: 'ic-fapesp',
          role: 'Undergraduate Research Scholar (FAPESP)',
          institution: 'ICMC-USP',
          institutionTerm: 'ICMC-USP',
          period: '2026 – Present',
          icon: 'flask',
          current: true,
          descriptionParts: [
            'Research funded by ',
            { term: 'FAPESP' },
            ' under Prof. Dr. Danilo Hernane Spatti, investigating hybrid database architectures and multi-model persistence in PostgreSQL 15+ — combining relational accounting tables (MCSE/MCPSE) with semi-structured BDGD geospatial data in JSONB and inverted GIN indexes. Applied to regulatory compliance auditing and ',
            { term: 'ANEEL' },
            ' Periodic Tariff Reviews in the power sector, including a streaming Java 21 ETL pipeline (Jackson Streaming API + Hibernate) and a Spring Boot 3 REST API.',
          ],
          skills: ['Java 21', 'Spring Boot 3', 'PostgreSQL / JSONB', 'Docker'],
        },
        {
          id: 'pellegrino',
          role: 'Apprentice (General Assistant)',
          institution: 'Pellegrino Auto & Motorcycle Parts',
          institutionTerm: 'Pellegrino',
          period: 'Apr 2023 – Feb 2024 · 11 mos · Varginha, MG',
          icon: 'briefcase',
          descriptionParts: [
            'On-site part-time general assistant at ',
            { term: 'Pellegrino' },
            ', supporting operational routines, administrative organization, and teamwork at one of Brazil’s largest automotive and motorcycle parts distributors.',
          ],
          skills: ['Operational Routines', 'Administrative Organization', 'Teamwork'],
        },
        {
          id: 'creas',
          role: 'Apprentice (Public Support & Case Routing)',
          institution: 'CREAS',
          institutionTerm: 'CREAS',
          period: 'Feb 2021 – Nov 2021 · 10 mos · Varginha, MG',
          icon: 'building',
          descriptionParts: [
            'Front-desk public service and case routing at ',
            { term: 'CREAS' },
            ' (Specialized Reference Center for Social Assistance), strengthening clear communication, active listening, empathy, and workflow organization.',
          ],
          skills: ['Public Support', 'Active Listening', 'Process Organization'],
        },
      ],
    },
    education: {
      eyebrow: '04 · Education',
      title: 'Academic & Technical Background',
      subtitle:
        'Pairing rigorous Computer Science & Information Systems training at USP with hands-on networking fundamentals.',
      items: [
        {
          id: 'bsi-usp',
          degree: 'B.S. in Information Systems (BSI)',
          institution: 'ICMC-USP (São Carlos)',
          institutionTerm: 'ICMC-USP',
          location: 'São Carlos, SP · Brazil',
          period: '2025 – 2029',
          icon: 'graduation',
          descriptionParts: [
            'Undergraduate degree in progress at ',
            { term: 'ICMC-USP' },
            ', focusing on Software Engineering, Databases, Algorithms, Data Structures, and Distributed Systems, alongside ',
            { term: 'FAPESP' },
            '-funded scientific research.',
          ],
          highlights: ['Java 21', 'PostgreSQL', 'C', 'Assembly'],
        },
        {
          id: 'senai-redes',
          degree: 'Technical Degree in Computer Networks',
          institution: 'SENAI (Varginha-MG)',
          institutionTerm: 'SENAI',
          location: 'Varginha, MG · Brazil',
          period: 'Completed',
          icon: 'network',
          descriptionParts: [
            'Completed technical program at ',
            { term: 'SENAI' },
            ', covering physical and logical network infrastructure, routing/switching, Linux & Windows Server administration, Active Directory, and perimeter security.',
          ],
          highlights: ['Active Directory', 'PowerShell', 'Docker', 'Networking'],
        },
      ],
    },
    contact: {
      eyebrow: '05 · Contact',
      phrases: [
        "Let's apply AI to your business?",
        'Send me a message!',
        "Let's build something together?",
      ],
      subtitle:
        'Open to Internship and Junior Software Engineer opportunities in Backend (Java), Data Architecture, and AI Agents.',
      emailLabel: 'Email',
      copyButton: 'Copy',
      copiedButton: 'Copied!',
      location: 'São Carlos, SP · ICMC-USP',
      builtWith:
        'Artificial Intelligence · LLMs · Backend Engineering · Intelligent Architecture',
    },
  },
};
