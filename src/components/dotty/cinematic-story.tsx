import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import videoAsset from '@/assets/dotty-experience.mp4.asset.json';
import milkAsset from '@/assets/dotty-milk.jpg.asset.json';
import coneAsset from '@/assets/dotty-cone.jpg.asset.json';
import { storyStage, videoTimeForProgress } from '@/lib/dotty-story';

const chapters = [
  { number: '01', title: 'Tudo começa com a cremosidade.', label: 'O começo de tudo' },
  { number: '02', title: 'Uma experiência feita para despertar os sentidos.', label: 'Um momento só seu' },
  { number: '03', title: 'E um toque final irresistível.', label: 'A melhor parte' },
];

export function CinematicStory() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const element = section.current;
    const media = video.current;
    if (!element || !media) return;
    gsap.registerPlugin(ScrollTrigger);
    const match = gsap.matchMedia();
    let requestedTime = 0;
    const seek = () => {
      if (!media.seeking && Math.abs(media.currentTime - requestedTime) > 0.035) media.currentTime = requestedTime;
    };
    media.addEventListener('seeked', seek);
    const setup = () => {
      element.dataset['ready'] = 'true';
      match.add('(prefers-reduced-motion: no-preference)', () => {
        const position = { progress: 0 };
        gsap.to(position, {
          progress: 1, ease: 'none',
          scrollTrigger: { trigger: element, start: 'top top', end: 'bottom bottom', scrub: 0.25, invalidateOnRefresh: true },
          onUpdate: () => {
            requestedTime = videoTimeForProgress(position.progress, media.duration);
            seek();
            element.dataset['stage'] = String(storyStage(position.progress));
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
      media.removeEventListener('seeked', seek);
    };
  }, []);

  return (
    <section ref={section} id="experiencia" className="cinematic-story" data-stage="0" aria-label="A experiência Dotty">
      <div className="cinematic-pin">
        <div className="story-top"><span>UMA EXPERIÊNCIA DOTTY</span><span>DO PRIMEIRO AO ÚLTIMO DETALHE</span></div>
        <div className="story-visual">
          <img className="story-poster" src={failed ? coneAsset.url : milkAsset.url} alt="Sorvete da sequência visual Dotty" />
          {!failed && <video ref={video} className="story-video" src={videoAsset.url} preload="auto" muted playsInline poster={milkAsset.url} onError={() => setFailed(true)} aria-label="Leite se transforma em uma casquinha de sorvete, finalizada com chocolate; sequência controlada pela rolagem" />}
        </div>
        <div className="chapter-copy">
          {chapters.map((chapter, index) => <div className={`chapter chapter-${index}`} key={chapter.number}><span className="eyebrow">{chapter.number} / {chapter.label}</span><h2>{chapter.title}</h2></div>)}
        </div>
        <div className="story-bottom"><span>CREMOSIDADE. SABOR. FELICIDADE.</span><div className="story-track"><div /></div><span className="story-chapter">01 — 03</span></div>
      </div>
    </section>
  );
}
