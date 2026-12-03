# andreluis.dev — Portfólio Pessoal

Site de portfólio pessoal de **André Luís da Silva Souza**, projetado com estética minimalista (*Clean Dev / Minimalist Engineering*) voltada para escaneabilidade técnica em Engenharia Backend (Java 21 & Spring Boot), Arquitetura de Dados (PostgreSQL / JSONB) e Agentes de IA.

## Stack

- **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Vite 6**
- **Lucide React** (ícones vetoriais)
- Tipografia: **Inter** (leitura) e **JetBrains Mono** (metadados técnicos e tags de stack)

## Estrutura do Projeto

```text
portfolio/
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── data/
│   │   └── portfolio.ts          # Fonte única de dados (projetos, pesquisa, stack, timeline e contato)
│   ├── components/
│   │   ├── Navbar.tsx            # Navegação fixa minimalista com rastreamento de seção ativa
│   │   ├── Hero.tsx              # Apresentação principal, disponibilidade e CTAs
│   │   ├── FeaturedProjects.tsx  # Grid 2x2 de projetos em destaque
│   │   ├── OtherProjects.tsx     # Lista compacta de outros projetos e fundamentos
│   │   ├── ResearchSection.tsx   # Resumo técnico da Iniciação Científica (IC FAPESP)
│   │   ├── StackSection.tsx      # Stack organizada em 3 colunas monocromáticas
│   │   ├── TimelineSection.tsx   # Linha do tempo vertical acadêmica e de pesquisa
│   │   ├── ContactFooter.tsx     # Links de contato, cópia rápida de e-mail e rodapé
│   │   ├── Reveal.tsx            # Animações sutis de entrada com respeito a prefers-reduced-motion
│   │   └── Icons.tsx             # Ícones SVG customizados (GitHub e LinkedIn)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
└── vite.config.ts
```

## Como Atualizar o Conteúdo

Todo o texto, projetos, tecnologias, linha do tempo e links de contato ficam centralizados em `src/data/portfolio.ts`. O tema visual segue a paleta oficial **Tokyo Night** (`#1A1B26`, `#24283B`, `#16161E`, `#C0CAF5`, `#A9B1D6`, `#565F89`, `#7AA2F7`, `#BB9AF7`, `#7DCFFF`, `#9ECE6A`).

## Execução Local

```bash
npm install
npm run dev
```

Para gerar o build de produção em `dist/`:

```bash
npm run build
npm run preview
```

## Deploy

O projeto está configurado com `base: './'` no `vite.config.ts`, permitindo publicação direta tanto na **Vercel** / **Netlify** (com domínio próprio) quanto no **GitHub Pages**.
