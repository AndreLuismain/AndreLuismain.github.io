# andreluis.dev — Portfólio Pessoal

Portfólio pessoal de **André Luís da Silva Souza** com estética espacial escura em azul elétrico/índigo/ciano (`#050814`–`#070B19`), rastro interativo do cursor em `<canvas>`, suporte bilíngue completo (**PT | EN**), barra de navegação flutuante inferior (*Floating Bottom Dock*), popups explicativos interativos e animações em **Framer Motion**.

## Stack

- **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (transições de seção, `layoutId` no dock e seletor de idioma, `whileTap` e modais)
- **Vite 6** + **Lucide React**
- Tipografia: **Plus Jakarta Sans** e **JetBrains Mono**

## Estrutura do Projeto

```text
portfolio/
├── index.html
├── public/
│   ├── favicon.svg
│   └── avatar.jpg                 # Opcional: adicione sua foto aqui para substituir o monograma AL
├── src/
│   ├── data/
│   │   └── i18n.ts                # Dicionário PT/EN, popups explicativos, projetos, experiências, formação, contatos e cores de glow
│   ├── components/
│   │   ├── MouseTrailCanvas.tsx   # Efeito fluido de rastro luminoso azul do mouse a 60fps
│   │   ├── TopBar.tsx             # Marca andreluis.dev e alternador animado PT | EN
│   │   ├── FloatingDock.tsx       # Barra flutuante inferior com scroll spy e indicador deslizante
│   │   ├── Hero.tsx               # Layout 2 colunas com Typewriter dinâmico, CTAs, sociais e moldura de avatar
│   │   ├── AboutSection.tsx       # Sobre Mim com termos clicáveis/hover interativos
│   │   ├── InteractiveTerm.tsx    # Popover flutuante em glassmorphism (FAPESP, ICMC-USP, ANEEL, CREA, Pelegrino, SENAI)
│   │   ├── ProjectsSection.tsx    # Cards com mini terminal mockup, badges com glow colorido e modal de detalhes
│   │   ├── TechBadge.tsx          # Badge de tecnologia que acende na cor oficial no hover
│   │   ├── ExperienceSection.tsx  # Cards estruturados de pesquisa e experiência profissional
│   │   ├── EducationSection.tsx   # Cards estruturados de formação acadêmica e técnica
│   │   ├── ContactSection.tsx     # Contatos reais e botão animado de copiar e-mail
│   │   └── Icons.tsx              # Ícones vetoriais (GitHub e LinkedIn)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
└── vite.config.ts
```

## Personalização Rápida

1. **Foto de perfil:** salve sua imagem em `public/avatar.jpg`. A moldura circular da Hero Section carrega o arquivo automaticamente.
2. **Dados de experiência (CREA / Pelegrino) e conteúdo PT/EN:** edite `src/data/i18n.ts`.

## Execução Local

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```
