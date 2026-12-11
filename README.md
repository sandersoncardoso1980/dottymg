# Dotty Sorveteria & Lanchonete

Site one-page da Dotty Sorveteria & Lanchonete (Entre Rios de Minas, MG), com
experiência de scrollytelling: splash de carregamento, vídeo controlado pela
rolagem e capítulos de fotos em tela cheia.

Stack: React 19, Vite, TanStack Start, Tailwind CSS v4, GSAP e Nitro.

## Desenvolvimento local

Você precisa de Node.js e npm — [instale com o nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone https://github.com/sandersoncardoso1980/dottymg.git
cd dottymg
npm install
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção (gera .vercel/output)
npm test        # testes (Vitest)
```

## Deploy na Vercel

O deploy é feito pela Vercel a partir deste repositório:

1. Na Vercel, **Add New → Project** e importe `sandersoncardoso1980/dottymg`.
2. Não é preciso configurar nada manualmente além do padrão: o preset
   `vercel` do Nitro (definido em `vite.config.ts`) gera `.vercel/output`
   durante o `npm run build`, e a Vercel publica essa saída.
3. Cada push na branch `main` gera um novo deploy de produção.
