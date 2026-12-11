import { useEffect, useRef, useState, type ReactNode } from 'react';

export type ChapterPhoto = {
  src: string;
  alt: string;
};

type ScrollChapterProps = {
  id: string;
  ariaLabel: string;
  photos: readonly ChapterPhoto[];
  className?: string;
  /** Recebe o índice da foto ativa (muda só na troca de fase). */
  children: (activeIndex: number) => ReactNode;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const smooth = (t: number) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

/**
 * Capítulo sticky em tela cheia: crossfade de fotos com zoom suave e fases
 * de texto sincronizadas ao progresso da rolagem.
 *
 * JS vanilla com rAF (sem GSAP — o ScrollTrigger fica isolado no componente
 * cinematográfico do hero, conforme o AGENTS.md). Opacidade/transform são
 * escritos direto nos nós; o React só re-renderiza quando a fase ativa muda.
 * Elementos com [data-chapter-reveal] sobem e aparecem no início do capítulo.
 * Com prefers-reduced-motion, o CSS torna o capítulo estático e este efeito
 * não anima nada.
 */
export function ScrollChapter({ id, ariaLabel, photos, className, children }: ScrollChapterProps) {
  const section = useRef<HTMLElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const reveal = element.querySelector<HTMLElement>('[data-chapter-reveal]');
    let ticking = false;
    let lastActive = 0;

    const update = () => {
      ticking = false;
      const rect = element.getBoundingClientRect();
      const total = element.offsetHeight - window.innerHeight;
      const progress = total <= 0 ? (rect.top <= 0 ? 1 : 0) : clamp(-rect.top / total, 0, 1);
      const n = photos.length;

      if (n === 1) {
        const layer = layers.current[0];
        if (layer) layer.style.transform = `scale(${(1.04 + 0.07 * progress).toFixed(4)})`;
      } else {
        const x = progress * (n - 1);
        layers.current.forEach((layer, i) => {
          if (!layer) return;
          layer.style.opacity =
            i === 0 ? '1' : String(smooth((x - (i - 1) - 0.22) / 0.56));
          const local = clamp(x - i + 0.5, 0, 1);
          layer.style.transform = `scale(${(1.045 + 0.065 * local).toFixed(4)})`;
        });
        const active = Math.round(x);
        if (active !== lastActive) {
          lastActive = active;
          setActiveIndex(active);
        }
      }

      if (reveal) {
        const shown = smooth(progress / 0.25);
        reveal.style.transform = `translateY(${((1 - shown) * 26).toFixed(1)}px)`;
      }
    };

    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [photos]);

  return (
    <section
      ref={section}
      id={id}
      className={`scroll-chapter ${className ?? ''}`}
      aria-label={ariaLabel}
    >
      <div className="scroll-chapter-pin">
        {photos.map((photo, i) => (
          <div
            key={photo.src}
            ref={(node) => {
              layers.current[i] = node;
            }}
            className="chapter-layer"
            style={i > 0 ? { opacity: 0 } : undefined}
            aria-hidden={i > 0 || undefined}
          >
            <img src={photo.src} alt={i === 0 ? photo.alt : ''} decoding="async" draggable={false} />
          </div>
        ))}
        <div className="chapter-shade chapter-shade-bottom" aria-hidden="true" />
        <div className="chapter-shade chapter-shade-top" aria-hidden="true" />
        {children(activeIndex)}
      </div>
    </section>
  );
}
