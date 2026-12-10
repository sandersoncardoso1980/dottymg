import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dottyVideoUrl, dottyPosterUrl, dottyFallbackUrl } from '@/lib/dotty-media';
import { storyStage, videoTimeForProgress, videoBackgroundAtTime } from '@/lib/dotty-story';

const chapters = [
  { number: '01', title: 'Tudo começa com a cremosidade.', label: 'O começo de tudo' },
  { number: '02', title: 'Uma experiência feita para despertar os sentidos.', label: 'Um momento só seu' },
  { number: '03', title: 'E um toque final irresistível.', label: 'A melhor parte' },
];

export function CinematicStory() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const element = section.current;
    const media = video.current;
    if (!element || !media) return;
    gsap.registerPlugin(ScrollTrigger);
    const match = gsap.matchMedia();
    let requestedTime = 0;

    const syncFrame = () => {
      element.style.setProperty('--cinema-background', videoBackgroundAtTime(media.currentTime));
      const stage = storyStage(media.currentTime / media.duration);
      element.dataset['stage'] = String(stage);
      setActiveStage((prev) => (prev === stage ? prev : stage));
    };

    const seek = () => {
      if (!media.seeking && Math.abs(media.currentTime - requestedTime) > 0.035) {
        media.currentTime = requestedTime;
      }
    };

    const onSeeked = () => {
      syncFrame();
      seek();
    };

    media.addEventListener('seeked', onSeeked);

    const setup = () => {
      element.dataset['ready'] = 'true';
      syncFrame();
      match.add('(prefers-reduced-motion: no-preference)', () => {
        const position = { progress: 0 };
        gsap.to(position, {
          progress: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            requestedTime = videoTimeForProgress(position.progress, media.duration);
            seek();
            element.style.setProperty('--story-progress', String(position.progress));
          },
        });
        ScrollTrigger.refresh();
      });
    };

    if (media.readyState >= 1) setup();
    else media.addEventListener('loadedmetadata', setup, { once: true });

    return () => {
      match.revert();
      media.removeEventListener('loadedmetadata', setup);
      media.removeEventListener('seeked', onSeeked);
    };
  }, []);

  return (
    <section ref={section} id="inicio" className="cinematic-story" data-stage="0" aria-label="A experiência Dotty">
      <span id="experiencia" className="story-start-anchor" />
      <div className="cinematic-pin">
        <div className="cinema-atmosphere" aria-hidden="true" />
        <div className="story-visual">
          <img
            className="story-poster"
            src={failed ? dottyFallbackUrl : dottyPosterUrl}
            alt="Sorvete da sequência visual Dotty"
          />
          {!failed && (
            <video
              ref={video}
              className="story-video"
              src={dottyVideoUrl}
              preload="auto"
              muted
              playsInline
              poster={dottyPosterUrl}
              onError={() => setFailed(true)}
              aria-label="Leite se transforma em uma casquinha de sorvete, finalizada com chocolate; sequência controlada pela rolagem"
            />
          )}
        </div>
        <div className="chapter-copy">
          <div className="chapter chapter-0 opening-chapter">
            <span className="eyebrow chapter-pill">
              <span className="chapter-pill-dot" />
              ENTRE RIOS DE MINAS, MG
            </span>
            <h1>
              A felicidade
              <br />
              tem <span>sabor.</span>
            </h1>
            <p>
              Seu momento mais cremoso começa aqui.
              <br />E tem um nome: Dotty.
            </p>
            <Button asChild variant="dotty">
              <a href="#visite">
                QUERO EXPERIMENTAR <ArrowUpRight />
              </a>
            </Button>
          </div>
          {chapters.slice(1).map((chapter, index) => (
            <div className={`chapter chapter-${index + 1}`} key={chapter.number}>
              <div className="chapter-glass-card">
                <span className="eyebrow chapter-pill">
                  <span className="chapter-pill-dot" />
                  {chapter.number} / {chapter.label}
                </span>
                <h2>{chapter.title}</h2>
              </div>
            </div>
          ))}
        </div>
        <div className="story-bottom">
          <span className="story-scroll">
            <ArrowDown /> CONTINUE A DESCOBRIR
          </span>
          <div className="story-track">
            <div />
          </div>
          <span className="story-chapter">0{activeStage + 1} — 03</span>
        </div>
      </div>
    </section>
  );
}