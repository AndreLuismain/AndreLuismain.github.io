/**
 * Fonte única de dados do portfólio de André Luís da Silva Souza.
 * Edite este arquivo para atualizar projetos, stack, trajetória ou links de contato.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  repoUrl: string;
  repoSlug: string;
}

export interface OtherProject {
  title: string;
  description: string;
  repoUrl: string;
}

export interface ResearchMeta {
  tag: string;
  title: string;
  summary: string;
  specs: { label: string; value: string }[];
  repoUrl: string;
  repoLabel: string;
}

export interface StackGroup {
  title: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  description: string;
  current?: boolean;
}

export const SITE = {
  brand: 'andreluis.dev',
  name: 'André Luís da Silva Souza',
  location: 'São Carlos, SP · ICMC-USP',
  githubUrl: 'https://github.com/AndreLuismain',
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Pesquisa', href: '#pesquisa' },
  { label: 'Stack', href: '#stack' },
  { label: 'Trajetória', href: '#trajetoria' },
  { label: 'Contato', href: '#contato' },
];

export const HERO = {
  availability: 'Disponível para Estágio / Dev Júnior',
  title: 'André Luís da Silva Souza',
  subtitle: 'Engenharia Backend em Java, Arquitetura de Dados e Agentes de IA.',
  description:
    'Estudante de Sistemas de Informação no ICMC-USP e pesquisador de Iniciação Científica (FAPESP). Construo APIs resilientes em Java 21 & Spring Boot, bancos de dados híbridos em PostgreSQL e serviços integrados a LLMs.',
  primaryCta: {
    label: 'Ver Projetos',
    href: '#projetos',
  },
  secondaryCta: {
    label: 'GitHub',
    href: 'https://github.com/AndreLuismain',
  },
} as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'ic-aneel-hybrid-database',
    title: 'Arquitetura de Dados Híbrida — Setor Elétrico (IC FAPESP)',
    category: 'Pesquisa & Arquitetura de Dados',
    description:
      'Banco de dados multimodelo em PostgreSQL 15+ unificando tabelas relacionais contábeis (MCSE/MCPSE) com dados geográficos semiestruturados (BDGD em JSONB com índices GIN) para auditoria regulatória da ANEEL. Inclui pipeline ETL em streaming com Java 21, API REST e dashboard web.',
    stack: ['Java 21', 'Spring Boot 3', 'PostgreSQL / JSONB', 'Docker'],
    repoUrl: 'https://github.com/AndreLuismain/ic-aneel-hybrid-database',
    repoSlug: 'AndreLuismain/ic-aneel-hybrid-database',
  },
  {
    id: 'simulador-transacoes-pix',
    title: 'Simulador de Transações Pix',
    category: 'Backend & Sistemas Distribuídos',
    description:
      'Motor de transferências financeiras em centavos inteiros com prevenção determinística de deadlocks (SELECT FOR UPDATE ordenado por UUID), livro-razão imutável (Append-Only Ledger), padrão Transactional Outbox e idempotência via Idempotency-Key.',
    stack: ['Java 21', 'Spring Boot 3', 'JPA / Flyway', 'PostgreSQL'],
    repoUrl: 'https://github.com/AndreLuismain/Java-Projects/tree/main/08-simulador-transacoes-pix',
    repoSlug: 'Java-Projects/08-simulador-transacoes-pix',
  },
  {
    id: 'api-gateway-agentes',
    title: 'API Gateway Reativo de Agentes de IA',
    category: 'Engenharia de IA & Reatividade',
    description:
      'Gateway não-bloqueante em Spring WebFlux com Rate Limiting em memória pelo algoritmo Token Bucket (HTTP 429 + Retry-After), classificador determinístico de complexidade de prompts (FAST vs. ROBUST) e rastreamento via X-Correlation-Id.',
    stack: ['Java 21', 'Spring WebFlux', 'Project Reactor', 'LLMs'],
    repoUrl: 'https://github.com/AndreLuismain/Java-Projects/tree/main/09-api-gateway-agentes',
    repoSlug: 'Java-Projects/09-api-gateway-agentes',
  },
  {
    id: 'agente-documentador-legado',
    title: 'Agente Documentador de Código Legado',
    category: 'Agentes de IA & Segurança',
    description:
      'Serviço de análise estática e geração automática de documentação para código legado (COBOL, Pascal, C, Java). Conta com proteção contra path traversal, sanitização de credenciais antes do envio ao LLM e cache determinístico por hash SHA-256.',
    stack: ['Java 21', 'Spring Boot 3', 'SHA-256', 'REST API'],
    repoUrl: 'https://github.com/AndreLuismain/Java-Projects/tree/main/10-agente-documentador-legado',
    repoSlug: 'Java-Projects/10-agente-documentador-legado',
  },
];

export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: 'Monorepositório Java & IA (11 projetos)',
    description:
      'Inclui motor de recomendação IC, orquestrador de relatórios, analisador de editais anti-SSRF e agendamento com lock pessimista.',
    repoUrl: 'https://github.com/AndreLuismain/Java-Projects',
  },
  {
    title: 'Simulador de Aula do Simões (Assembly 16-bit & C)',
    description:
      'Jogo em Assembly para o Processador ICMC-USP com escrita direta em memória de vídeo e simulador de CPU em C.',
    repoUrl: 'https://github.com/AndreLuismain/Simulador-de-Aula-do-Simoes',
  },
  {
    title: 'EICerrado (Unity 6 & C#)',
    description:
      'Jogo educacional 3D sobre o bioma Cerrado com IA via NavMesh, avaliação fotográfica por Raycasting/Frustum e arquitetura em 13 namespaces.',
    repoUrl: 'https://github.com/AndreLuismain/JogoCerrado',
  },
  {
    title: 'Automação Active Directory (PowerShell & Java LDAP)',
    description:
      'Provisionamento em lote de OUs/usuários, endurecimento via GPO e consulta LDAP/JNDI.',
    repoUrl: 'https://github.com/AndreLuismain/senai-security-active-directory',
  },
];

export const RESEARCH: ResearchMeta = {
  tag: 'Iniciação Científica · FAPESP',
  title: 'Persistência Híbrida para Conformidade Regulatória no Setor Elétrico',
  summary:
    'Investigação aplicada no ICMC-USP sobre modelagem multimodelo em PostgreSQL 15+ combinando integridade relacional contábil (MCSE/MCPSE) com consultas flexíveis em documentos JSONB indexados via GIN (BDGD) para auditoria regulatória da ANEEL.',
  specs: [
    { label: 'Instituição', value: 'ICMC-USP (São Carlos)' },
    { label: 'Fomento', value: 'Bolsista FAPESP · 2026 – Atual' },
    { label: 'Orientação', value: 'Prof. Dr. Danilo Hernane Spatti' },
    { label: 'Núcleo Técnico', value: 'PostgreSQL 15+ · JSONB/GIN · Java 21 ETL' },
  ],
  repoUrl: 'https://github.com/AndreLuismain/ic-aneel-hybrid-database',
  repoLabel: 'Explorar arquitetura da pesquisa',
};

export const STACK_GROUPS: StackGroup[] = [
  {
    title: 'Backend & APIs',
    items: [
      'Java 21 LTS',
      'Spring Boot 3',
      'Spring WebFlux',
      'Project Reactor',
      'Spring Data JPA',
      'Hibernate',
      'OpenAPI/Swagger',
      'JUnit 5',
      'Mockito',
    ],
  },
  {
    title: 'Dados & Engenharia de IA',
    items: [
      'PostgreSQL (Relacional + JSONB / GIN)',
      'Flyway',
      'Jackson Streaming ETL',
      'Integração com LLMs',
      'Rate Limiting',
      'Cache SHA-256',
    ],
  },
  {
    title: 'Fundamentos & Infra',
    items: [
      'C (C11)',
      'C++17',
      'SQL',
      'Docker',
      'Git',
      'Maven',
      'Gradle',
      'Redes de Computadores',
      'Linux',
      'Windows Server / AD',
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2026 – Atual',
    role: 'Pesquisador de Iniciação Científica (Bolsista FAPESP)',
    organization: 'ICMC-USP',
    description:
      'Pesquisa sobre Arquitetura de Dados Híbrida (PostgreSQL + JSONB) aplicada à conformidade regulatória no setor elétrico (ANEEL), sob orientação do Prof. Dr. Danilo Hernane Spatti.',
    current: true,
  },
  {
    period: '2025 – 2029 (prev.)',
    role: 'Bacharelado em Sistemas de Informação',
    organization: 'ICMC-USP (São Carlos)',
    description:
      'Graduação em andamento com foco em Engenharia de Software, Bancos de Dados, Algoritmos e Sistemas Distribuídos.',
  },
  {
    period: 'Concluído',
    role: 'Técnico em Redes de Computadores',
    organization: 'SENAI (Varginha-MG)',
    description:
      'Formação técnica em infraestrutura de redes, roteamento/switching, servidores Linux/Windows Server, Active Directory e segurança de perímetro.',
  },
];

export const CONTACT = {
  headline:
    'Aberto a oportunidades de Estágio e Desenvolvedor Júnior em Backend, Dados e IA.',
  github: {
    label: 'GitHub',
    handle: 'github.com/AndreLuismain',
    url: 'https://github.com/AndreLuismain',
  },
  // Substitua os placeholders abaixo pelos seus dados reais antes do deploy
  linkedin: {
    label: 'LinkedIn',
    handle: '[SEU_LINKEDIN]',
    url: '[SEU_LINKEDIN]',
  },
  email: '[SEU_EMAIL]',
} as const;
