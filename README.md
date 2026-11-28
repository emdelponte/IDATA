# IDATA-UFV: website do instituto

Site estático em **Astro**, com notícias em Markdown e painel de edição **Sveltia CMS** em `/admin`.
Textos e menus vêm de idata.ufv.br; as imagens são espaços reservados (quadros listrados com a proporção sugerida).

## Rodar no computador

```bash
npm install
npm run dev        # abre em http://localhost:4321
npm run build      # gera o site final em dist/
```

## Onde fica cada coisa

| O quê | Onde |
|---|---|
| Notícias (uma por arquivo) | `src/content/noticias/*.md` |
| Textos das páginas institucionais | `src/content/paginas/*.md` |
| Equipe, laboratórios, áreas, contatos | `src/data/*.json` |
| Menu | `src/data/nav.json` |
| Páginas | `src/pages/` |
| Cores e fontes | `src/styles/global.css` (bloco `:root`) |
| Logotipo | `public/images/logo-idata.webp` e versão para modo escuro |
| Painel de edição | `public/admin/` |

Para trocar um espaço reservado por uma foto, preencha o campo `image` da notícia (ou passe `src` ao componente `Placeholder`).

## Publicar (Cloudflare Pages ou Netlify)

1. O código já está em `emdelponte/IDATA`.
2. No Cloudflare Pages ou Netlify, conecte o repositório. Comando de build: `npm run build`; pasta de saída: `dist`.
3. O `public/admin/config.yml` já aponta para `emdelponte/IDATA`.
4. Login no painel: crie um GitHub OAuth App e use o autenticador do Sveltia (`sveltia-cms-auth`, um Cloudflare Worker gratuito) e preencha `base_url` no `config.yml`. Quem edita entra em `https://SEU-SITE/admin` com a conta do GitHub.
5. Cada notícia salva no painel vira um commit, e o site é reconstruído sozinho em cerca de 1 minuto.

## Prévia em arquivo único

`npm run build && npm run preview-artifact` gera `preview/idata-preview.html`, com todas as páginas num só arquivo (navegação por `#`). Serve só para mostrar o protótipo.
