import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight, Instagram, MapPin, Menu, X, Heart } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CinematicStory } from '@/components/dotty/cinematic-story';
import { Gallery } from '@/components/dotty/gallery';
import { dottyMaps } from '@/lib/dotty-story';

const logo = '/dotty-logo.png'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Dotty Sorveteria — O sabor da felicidade | Entre Rios de Minas' },
      {
        name: 'description',
        content:
          'Seu momento mais cremoso começa na Dotty. Conheça nossa experiência e visite a Rua Aurélio Ribeiro, 279, em Entre Rios de Minas.',
      },
      { property: 'og:title', content: 'Dotty Sorveteria — O sabor da felicidade' },
      {
        property: 'og:description',
        content: 'Cremosidade, sabor e um momento só seu. Encontre a Dotty em Entre Rios de Minas.',
      },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: Index,
});

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`brand ${footer ? 'brand-footer' : ''}`} href="#inicio" aria-label="Dotty — início">
      <img src={logo} alt="Dotty" />
      <span>SORVETERIA & LANCHONETE</span>
    </a>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <Brand />
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
          <a href="#experiencia" onClick={() => setMenuOpen(false)}>
            A experiência
          </a>
          <a href="#dotty" onClick={() => setMenuOpen(false)}>
            A Dotty
          </a>
          <a href="#sabores" onClick={() => setMenuOpen(false)}>
            Nossos sabores
          </a>
          <a href="#galeria" onClick={() => setMenuOpen(false)}>
            Galeria
          </a>
        </nav>
        <Button asChild variant="dottyOutline" className="header-cta">
          <a href="#visite">
            Visite a Dotty <ArrowUpRight />
          </a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </header>

      <main id="conteudo">
        <CinematicStory />

        <section id="dotty" className="about-section section-wrap">
          <div className="section-inner">
            <div className="section-label">
              <span className="eyebrow">OLÁ, SOMOS A DOTTY.</span>
              <span>02 / A NOSSA MARCA</span>
            </div>
            <div className="about-body about-glass-panel">
              <h2>
                Pequenos momentos.
                <br />
                <span>Uma felicidade enorme.</span>
              </h2>
              <div className="about-copy">
                <div className="about-logo-badge">
                  <img src={logo} alt="Logotipo oficial Dotty" loading="lazy" />
                </div>
                <p>
                  Tem dias que pedem uma pausa. Um encontro, uma conversa e aquele sorvete que deixa o momento ainda
                  melhor.
                </p>
                <p>Na Dotty, em Entre Rios de Minas, o convite é simples: venha experimentar o sabor da felicidade.</p>
                <a
                  className="text-link"
                  href="https://www.instagram.com/dotty_mg/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Encontre a gente no Instagram <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="brand-ribbon-wrap">
          <div className="brand-ribbon" aria-label="Produzidos por nós, com amor e qualidade">
            <span>COM AMOR</span>
            <Heart />
            <span>COM QUALIDADE</span>
            <Heart />
            <span>COM SABOR</span>
            <Heart />
            <span>COM AMOR</span>
          </div>
        </div>

        <section id="sabores" className="flavors-section section-wrap">
          <div className="section-inner">
            <div className="section-label">
              <span className="eyebrow">QUAL É O SEU MOMENTO?</span>
              <span>03 / PARA EXPERIMENTAR</span>
            </div>
            <div className="flavors-heading">
              <h2>
                Um convite
                <br />
                ao seu paladar.
              </h2>
              <p>
                Escolha sua próxima pausa.
                <br />
                Conheça as opções na nossa loja.
              </p>
            </div>
            <div className="flavor-list">
              {['Sorvetes', 'Picolés', 'Geladinhos'].map((name, i) => (
                <a href="#visite" className="flavor-row" key={name}>
                  <div className="flavor-row-top">
                    <span className="flavor-number">0{i + 1}</span>
                    <span className="flavor-arrow-badge">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <h3>{name}</h3>
                </a>
              ))}
            </div>
            <a
              className="text-link flavor-instagram"
              href="https://www.instagram.com/dotty_mg/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram /> Mais da Dotty no Instagram <ArrowUpRight />
            </a>
          </div>
        </section>

        <Gallery />

        <section id="visite" className="visit-section section-wrap">
          <div className="section-inner">
            <div className="section-label">
              <span className="eyebrow">A GENTE SE ENCONTRA AQUI.</span>
              <span>05 / VISITE A DOTTY</span>
            </div>
            <div className="visit-body visit-glass-shell">
              <div>
                <h2>
                  Seu próximo
                  <br />
                  momento <span>Dotty.</span>
                </h2>
                <div className="address">
                  <div className="address-icon">
                    <MapPin />
                  </div>
                  <p>
                    Rua Aurélio Ribeiro, 279
                    <br />
                    <span>Entre Rios de Minas · MG</span>
                  </p>
                </div>
                <Button asChild variant="dotty">
                  <a href={dottyMaps} target="_blank" rel="noopener noreferrer">
                    COMO CHEGAR <ArrowUpRight />
                  </a>
                </Button>
              </div>
              <div className="map-container">
                <iframe
                  title="Localização da Dotty — Rua Aurélio Ribeiro, 279"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    'Rua Aurélio Ribeiro, 279, Entre Rios de Minas, MG'
                  )}&z=17&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a href={dottyMaps} target="_blank" rel="noopener noreferrer" className="map-caption">
                  <span>
                    <MapPin /> DOTTY · ENTRE RIOS DE MINAS
                  </span>
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="final-cta-wrap">
          <section className="final-cta">
            <span className="eyebrow">SEMPRE CABE UM MOMENTO DE FELICIDADE.</span>
            <h2>
              Seu próximo sorvete
              <br />
              favorito está esperando.
            </h2>
            <Button asChild variant="dotty">
              <a href="#visite">
                ENCONTRE A DOTTY <ArrowUpRight />
              </a>
            </Button>
          </section>
        </div>
      </main>

      <div className="site-footer-wrap">
        <footer className="site-footer">
          <Brand footer />
          <p>
            O sabor da felicidade.
            <br />
            <span>Entre Rios de Minas, MG</span>
          </p>
          <a
            className="footer-instagram"
            href="https://www.instagram.com/dotty_mg/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram /> @dotty_mg <ArrowUpRight />
          </a>
          <a className="back-top" href="#inicio" aria-label="Voltar ao início">
            <ArrowUpRight />
          </a>
        </footer>
      </div>
    </>
  );
}