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
        <div className="story-visual">
          <img
            className="story-poster"
            src={failed ? dottyFallbackUrl : dottyPosterUrl}
            alt={
              failed
                ? 'Taça de sorvete finalizada com calda de caramelo, granulado e canudinho'
                : 'Bolas de sorvete caindo na taça'
            }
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
              aria-label="Bolas de sorvete caem em uma taça, recebem calda de caramelo, granulado e um canudinho; sequência controlada pela rolagem"
            />
          )}
        </div>
        <div className="story-wash" aria-hidden="true" />
        <div className="story-wash-final" aria-hidden="true" />
        <div className="chapter-copy">
          <div className="chapter chapter-0 opening-chapter">
            <span className="eyebrow chapter-pill">
              <span className="chapter-pill-dot" />
              Entre Rios de Minas · MG
            </span>
            <h1>
              A felicidade
              <br />
              tem <span>sabor.</span>
            </h1>
            <p>Seu momento mais cremoso começa aqui. E tem um nome: Dotty.</p>
            <Button asChild variant="dotty">
              <a href="#visite">
                Quero experimentar <ArrowUpRight />
              </a>
            </Button>
          </div>
          {chapters.slice(1).map((chapter, index) => (
            <div className={`chapter chapter-${index + 1}`} key={chapter.number}>
              <span className="eyebrow chapter-pill">
                <span className="chapter-pill-dot" />
                {chapter.label}
              </span>
              <h2>{chapter.title}</h2>
            </div>
          ))}
        </div>
        <div className="story-bottom">
          <span className="story-scroll">
            <ArrowDown aria-hidden="true" /> <span>Continue a descobrir</span>
          </span>
          <div className="story-track">
            <div />
          </div>
          <span className="story-chapter">{activeStage + 1} de 3</span>
        </div>
      </div>
    </section>
  );
}