## Deploy

- O deploy é na **Vercel**, a partir deste repositório no GitHub (branch `main`). Sem Lovable: o projeto foi desacoplado em 2026-12-11 e não sincroniza mais com nenhum editor externo.
- O preset `vercel` do Nitro (em `vite.config.ts`) gera `.vercel/output` no `npm run build`, então basta importar o repositório na Vercel sem build settings manuais além do padrão.
- Mantenha a branch em estado funcional: todo push na `main` vira deploy.

## Application architecture
- Keep the requested one-page experience at `/`, with same-page anchors for its explicitly requested sections; preserve a single scroll narrative.
- The scroll video (`public/dotty-experience.mp4`, 8s, keyframe every 4 frames for smooth scrubbing), its first/last-frame JPG posters, and the chapter photos (`public/photos/`) live in `public/`.
- Isolate GSAP ScrollTrigger and video seeking in the cinematic component, with pure progress helpers tested separately; this avoids page-wide rerenders during scrolling.
- Derive the cinematic background from offline samples of the supplied video and update its semantic CSS token after each completed seek; this keeps color changes aligned with the displayed frame in both scroll directions without canvas cross-origin reads.
- Do not edit a file whose header says it is automatically generated (e.g. `src/routeTree.gen.ts`), and do not put secret values in the repo.
