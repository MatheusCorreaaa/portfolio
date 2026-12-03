# Regras do projeto (leia antes de editar)

Portfólio pessoal em **Next.js 15 (App Router) + TypeScript**, estética dark/"terminal refinado".

## Identidade visual (não mudar sem pedido)
- Fundo `#0a0b0d`, texto `#f3f3f1`, secundário `#8a909b`; menu em papel `#fafaf8`. Tokens em `app/globals.css` (`:root`).
- Fontes self-hosted via `@fontsource`: Poppins (títulos), Inter Variable (texto), JetBrains Mono (detalhes).
- Assinatura do site: **cursor de colchetes** que se encaixa em `a`, `button` e `[data-snap]`, e o **menu branco** que desliza sobre o hero escuro.
- Cantos "viewfinder" nos cards via classe `.cm`. Divisores de 1px `var(--line)`.

## Estrutura
- `lib/content.ts` dados pessoais e skills · `lib/i18n.ts` textos PT/EN · `lib/projects.ts` projetos.
- `components/` um componente por responsabilidade (Boot, Nav, MenuOverlay, Hero, sections, Footer, ProjectPage, Mock, Carousel, Reveal, Texture, CursorBrackets).
- Rotas: `/` e `/projetos/[slug]` (estática, gerada de `PROJECTS`).
- Fase de entrada: o script em `app/layout.tsx` define `html[data-phase]` ("boot" só na home, 1x por sessão).

## Regras de trabalho
- Todo texto novo entra nos dois idiomas (`pt` e `en`).
- Animações respeitam `prefers-reduced-motion`. Nada fica invisível sem JavaScript (veja `Reveal`).
- Antes de concluir: rodar `npm run build` e corrigir erros de tipo.
- Não usar `localStorage` fora de try/catch.
- Evitar novas dependências sem necessidade.
