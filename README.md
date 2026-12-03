# Portfólio (Next.js 15)

Portfólio one-page dark, bilíngue (PT/EN), com tela de boot, cursor de colchetes, menu lateral branco, grid de skills e páginas de projeto.

## Rodar
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```
Requer Node 18.18+ (recomendado 20 ou 22).

## Personalizar (tudo em `lib/`)
| Arquivo | O que editar |
|---|---|
| `lib/content.ts` | Nome, e-mail, redes, caminho do CV (`cvUrl`), skills |
| `lib/i18n.ts` | Textos PT/EN: sobre, formação, experiência, rótulos |
| `lib/projects.ts` | Projetos, textos PT/EN, tecnologias, repositórios, links e imagens |

- **CV:** para atualizar o currículo, substitua o PDF em `public/` ou ajuste `cvUrl` em `lib/content.ts`.
- **Novo projeto:** adicione um item em `PROJECTS` com o nome do repositório. Coloque as imagens opcionais em `public/projects/`. A rota `/projetos/<id>` é criada no build.

## Deploy na Vercel
1. Suba o projeto no GitHub.
2. Em vercel.com, **Add New → Project**, importe o repositório e clique em Deploy. Não precisa de variáveis de ambiente.

## Estrutura
```
app/            layout, home, /projetos/[slug], globals.css
components/     Boot, Nav, MenuOverlay, Hero, sections, Footer, ProjectPage, Carousel, Reveal, Texture, CursorBrackets
lib/            content, i18n, projects, useGoSection
```
