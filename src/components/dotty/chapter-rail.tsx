import { useEffect, useRef, useState } from 'react';

const chapters = [
  { id: 'experiencia', label: 'Experiência' },
  { id: 'dotty', label: 'A marca' },
  { id: 'sabores', label: 'Sabores' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'visite', label: 'Visite' },
] as const;

/**
 * Trilho de capítulos fixo à direita (pontinhos + rótulos) e, no mobile,
 * barra de progresso de leitura no topo. O capítulo ativo é o último cujo
 * topo já passou da metade da tela. JS vanilla com rAF, sem GSAP.
 */
export function ChapterRail() {
  const [activeIndex, setActiveIndex] = useState(0);
  const topFill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let ticking = false;
    let lastActive = 0;

    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (topFill.current) {
        const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
        topFill.current.style.transform = `scaleX(${ratio})`;
      }
      const mid = window.innerHeight * 0.5;
      let active = 0;
      chapters.forEach((chapter, i) => {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= mid) active = i;
      });
      if (active !== lastActive) {
        lastActive = active;
        setActiveIndex(active);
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
  }, []);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Alinha o topo do capítulo ao topo da tela (o pin sticky preenche a
    // viewport); scrollIntoView herdaria o scroll-padding do cabeçalho.
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div className="top-progress" aria-hidden="true">
        <span ref={topFill} />
      </div>
      <nav className="chapter-rail" aria-label="Capítulos">
        {chapters.map((chapter, i) => (
          <button
            key={chapter.id}
            type="button"
            className={i === activeIndex ? 'is-active' : undefined}
            aria-label={`Ir para: ${chapter.label}`}
            aria-current={i === activeIndex ? 'true' : undefined}
            onClick={() => goTo(chapter.id)}
          >
            <span className="chapter-rail-dot" aria-hidden="true" />
            <span className="chapter-rail-label">{chapter.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
