import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight, Heart, IceCreamCone, Instagram, MapPin, Menu, Popsicle, Snowflake, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CinematicStory } from '@/components/dotty/cinematic-story';
import { Gallery } from '@/components/dotty/gallery';
import { dottyMaps } from '@/lib/dotty-story';

const logo = '/dotty-logo.png';

const categories = [
  { name: 'Sorvetes', Icon: IceCreamCone },
  { name: 'Picolés', Icon: Popsicle },
  { name: 'Geladinhos', Icon: Snowflake },
];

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
      <span>
        Sorveteria &amp;
        <br />
        Lanchonete
      </span>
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
          <div className="section-inner about-grid">
            <div className="about-body">
              <div className="section-label">
                <span className="eyebrow">Olá, somos a Dotty.</span>
              </div>
              <h2>
                Pequenos momentos.
                <br />
                <span>Uma felicidade enorme.</span>
              </h2>
              <div className="about-copy">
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
            <figure className="about-photo">
              <img
                src="/dotty-interior.jpeg"
                alt="Salão da Dotty, com mesas e cadeiras de madeira e luz natural entrando pelas janelas"
                width={855}
                height={1184}
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        <div className="brand-ribbon-wrap">
          <div className="brand-ribbon" aria-label="Produzidos por nós, com amor e qualidade">
            <span>COM AMOR</span>
            <Heart aria-hidden="true" />
            <span>COM QUALIDADE</span>
            <Heart aria-hidden="true" />
            <span>COM SABOR</span>
          </div>
        </div>

        <section id="sabores" className="flavors-section section-wrap">
          <div className="section-inner">
            <div className="section-label">
              <span className="eyebrow">Qual é o seu momento?</span>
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
            <div className="flavor-list" role="list">
              {categories.map(({ name, Icon }) => (
                <div className="flavor-card" role="listitem" key={name}>
                  <span className="flavor-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{name}</h3>
                </div>
              ))}
            </div>
            <div className="flavors-actions">
              <Button asChild variant="dotty">
                <a href="#visite">
                  Visite a Dotty <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <Gallery />

        <section id="visite" className="visit-section section-wrap">
          <div className="section-inner">
            <div className="section-label">
              <span className="eyebrow">A gente se encontra aqui.</span>
            </div>
            <div className="visit-body">
              <div>
                <h2>
                  Seu próximo
                  <br />
                  momento Dotty.
                </h2>
                <div className="visit-actions">
                  <div className="address">
                    <div className="address-icon">
                      <MapPin aria-hidden="true" />
                    </div>
                    <p>
                      Rua Aurélio Ribeiro, 279
                      <br />
                      <span>Entre Rios de Minas · MG</span>
                    </p>
                  </div>
                  <Button asChild variant="dotty">
                    <a href={dottyMaps} target="_blank" rel="noopener noreferrer">
                      Ver como chegar <ArrowUpRight />
                    </a>
                  </Button>
                </div>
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
                    <MapPin aria-hidden="true" /> Dotty · Entre Rios de Minas
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="final-cta-wrap">
          <section className="final-cta">
            <span className="eyebrow">Sempre cabe um momento de felicidade.</span>
            <h2>
              Seu próximo sorvete
              <br />
              favorito está esperando.
            </h2>
            <Button asChild variant="dotty">
              <a href="#visite">
                Encontre a Dotty <ArrowUpRight />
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
            <Instagram aria-hidden="true" /> @dotty_mg <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="back-top" href="#inicio" aria-label="Voltar ao início">
            <ArrowUpRight aria-hidden="true" />
          </a>
        </footer>
      </div>
    </>
  );
}
