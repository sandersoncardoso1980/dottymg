import { useEffect, useRef, useState } from 'react';
import { dottyLogoUrl, dottyPreloadImages } from '@/lib/dotty-media';

/**
 * Tela de abertura: disco do logotipo + progresso real do pré-carregamento
 * (vídeo do hero e fotos dos capítulos).
 *
 * Renderizada também no SSR para cobrir a página desde o primeiro paint;
 * o progresso é atualizado por refs (sem re-render, sem mismatch de
 * hidratação). Sem JS, uma animação CSS esconde a splash após 8s, então
 * ela nunca bloqueia a página. Com prefers-reduced-motion, o CSS a esconde
 * de imediato e o efeito apenas a remove, sem espera nem trava de rolagem.
 */
export function Splash() {
  const [removed, setRemoved] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const pct = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Hidratação muito lenta: a animação CSS já escondeu a splash; não
    // travar a rolagem nem voltar ao topo por cima do visitante.
    if (reduced || performance.now() > 8000) {
      setRemoved(true);
      return;
    }

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (!window.location.hash) window.scrollTo(0, 0);
    document.documentElement.classList.add('splash-loading');

    const start = performance.now();
    const total = dottyPreloadImages.length + 1; // imagens + vídeo
    let loaded = 0;
    let done = false;
    let fadeTimer = 0;
    let removeTimer = 0;

    const finish = () => {
      if (done) return;
      done = true;
      if (fill.current) fill.current.style.width = '100%';
      if (pct.current) pct.current.textContent = '100%';
      const wait = Math.max(0, 700 - (performance.now() - start));
      fadeTimer = window.setTimeout(() => {
        document.documentElement.classList.remove('splash-loading');
        root.current?.classList.add('is-done');
        removeTimer = window.setTimeout(() => setRemoved(true), 700);
      }, wait);
    };

    const bump = () => {
      loaded += 1;
      const value = Math.round((loaded / total) * 100);
      if (fill.current) fill.current.style.width = `${value}%`;
      if (pct.current) pct.current.textContent = `${value}%`;
      if (loaded >= total) finish();
    };

    dottyPreloadImages.forEach((src) => {
      const img = new Image();
      img.onload = bump;
      img.onerror = bump;
      img.src = src;
    });

    // O vídeo já está no DOM (hero, preload="auto"); só observamos o estado.
    let videoCounted = false;
    const countVideo = () => {
      if (!videoCounted) {
        videoCounted = true;
        bump();
      }
    };
    const video = document.querySelector<HTMLVideoElement>('.story-video');
    if (!video || video.readyState >= 4) {
      countVideo();
    } else {
      video.addEventListener('canplaythrough', countVideo);
      video.addEventListener('error', countVideo, true);
    }

    const capTimer = window.setTimeout(finish, 7000);

    return () => {
      window.clearTimeout(capTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
      document.documentElement.classList.remove('splash-loading');
      video?.removeEventListener('canplaythrough', countVideo);
      video?.removeEventListener('error', countVideo, true);
    };
  }, []);

  if (removed) return null;

  return (
    <div ref={root} className="splash" role="status" aria-label="Carregando a Dotty">
      <img src={dottyLogoUrl} alt="Dotty Sorveteria" width={160} height={160} />
      <div className="splash-bar" aria-hidden="true">
        <span ref={fill} />
      </div>
      <div ref={pct} className="splash-pct" aria-hidden="true">
        0%
      </div>
    </div>
  );
}
