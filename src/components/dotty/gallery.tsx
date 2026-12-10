import { dottyGalleryPhotos } from '@/lib/dotty-media';

export function Gallery() {
  return (
    <section id="galeria" className="gallery-section section-wrap">
      <div className="section-inner">
        <div className="section-label">
          <span className="eyebrow">MOMENTOS DOTTY.</span>
          <span>04 / GALERIA</span>
        </div>
        <div className="flavors-heading">
          <h2>
            Um gostinho
            <br />
            de felicidade.
          </h2>
          <p>
            Casquinhas, milkshakes, picolés e sundaes.
            <br />
            Um pouco do que faz um momento Dotty.
          </p>
        </div>
        <div className="gallery-grid">
          {dottyGalleryPhotos.map((photo) => (
            <figure className="gallery-item" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>
                <span>{photo.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="gallery-note">Imagens ilustrativas.</p>
      </div>
    </section>
  );
}
