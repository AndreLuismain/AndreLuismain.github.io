# andreluis.dev — Portfólio Pessoal

Portfólio pessoal de **André Luís da Silva Souza** com paleta **Areia & Dourado sobre Grafite Escuro** (`#0B0B0D`–`#16161A`, `#D6B98C`, `#E8D3B0`, `#C9A461`, `#F2DFB6`, `#F7F5F0`), camada animada de estrelinhas cintilantes, rastro luminoso dourado em `<canvas>`, suporte bilíngue completo (**PT | EN**), navegação dinâmica (**Bottom Dock → Sidebar lateral fixa recolhível** ao rolar) e animações em **Framer Motion**.

## Stack

- **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (transições de seção, `layoutId`, morphing Dock/Sidebar, modais e `whileTap`)
- **Vite 6** + **Lucide React**
- Tipografia: **Plus Jakarta Sans** e **JetBrains Mono**

## Estrutura do Projeto

```text
portfolio/
├── index.html
├── public/
│   ├── avatar.jpg                 # Foto de perfil carregada na Hero e na Sidebar
│   └── favicon.svg
├── src/
│   ├── data/
│   │   └── i18n.ts                # Dicionário PT/EN, stats, popups (FAPESP, ICMC-USP, ANEEL, Pellegrino, CREAS, SENAI), projetos, experiências e contatos
│   ├── hooks/
│   │   └── useTypewriter.ts       # Hook reutilizável para animação de digitação (Hero e Contato)
│   ├── components/
│   │   ├── TwinklingStars.tsx     # Camada GPU-acelerada de estrelinhas cintilantes (branco quente e dourado)
│   │   ├── MouseTrailCanvas.tsx   # Rastro luminoso areia/dourado do mouse em <canvas> a 60fps
│   │   ├── TopBar.tsx             # Marca andreluis.dev e alternador animado PT | EN
│   │   ├── FloatingDock.tsx       # Barra flutuante inferior arredondada (Hero e mobile)
│   │   ├── SidebarNav.tsx         # Sidebar lateral fixa recolhível (desktop após rolar a Hero)
│   │   ├── ResumeModal.tsx        # Modal executivo imprimível ("Ver Currículo" / "View Resume")
│   │   ├── Hero.tsx               # Hero ampliada (max-w-7xl), avatar circular, typewriter e faixa de 4 credenciais
│   │   ├── AboutSection.tsx       # Sobre Mim com termos interativos
│   │   ├── InteractiveTerm.tsx    # Popover flutuante (hover/click) com contexto e seletividade
│   │   ├── ProjectsSection.tsx    # Cards com mini terminal mockup, badges com glow oficial da tech e modal de detalhes
│   │   ├── TechBadge.tsx          # Badge de tecnologia com glow desfocado na cor oficial no hover
│   │   ├── ExperienceSection.tsx  # Cards de pesquisa (FAPESP) e experiência profissional (Pellegrino e CREAS)
│   │   ├── EducationSection.tsx   # Cards de formação acadêmica (ICMC-USP) e técnica (SENAI)
│   │   ├── ContactSection.tsx     # Chamada final com Typewriter dinâmico, contatos reais e botão copiar e-mail
│   │   └── Icons.tsx              # Ícones vetoriais (GitHub e LinkedIn)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
└── vite.config.ts
```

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
