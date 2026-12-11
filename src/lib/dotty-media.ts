// Media served from /public (Vite copies it to the site root).
export const dottyVideoUrl = '/dotty-experience.mp4';
export const dottyPosterUrl = '/dotty-hero-inicio.jpg'; // first frame of the video
export const dottyFallbackUrl = '/dotty-hero-fim.jpg'; // last frame of the video
export const dottyLogoUrl = '/dotty-logo.png';

// Real photo of the shop floor, used full-screen in the brand chapter.
export const dottyInteriorPhoto = {
  src: '/dotty-interior.jpeg',
  alt: 'Salão da Dotty, com mesas e cadeiras de madeira e luz natural entrando pelas janelas',
} as const;

// Fictional product photos (generated illustrations, not the shop's real photos).
// Flavors chapter, in the same order as the category list in the page.
export const dottyFlavorPhotos = [
  {
    src: '/photos/casquinha.webp',
    alt: 'Casquinha com três bolas de sorvete e uma cereja',
    caption: 'Sorvetes',
  },
  {
    src: '/photos/picoles.webp',
    alt: 'Picolés artesanais coloridos de morango, manga, chocolate e limão',
    caption: 'Picolés',
  },
  {
    src: '/photos/geladinhos.webp',
    alt: 'Geladinhos coloridos amarrados em caixote de madeira com gelo',
    caption: 'Geladinhos',
  },
] as const;

// Gallery chapter.
export const dottyGalleryPhotos = [
  {
    src: '/photos/milkshake.webp',
    alt: 'Milkshake de morango com chantilly, cereja e canudo listrado',
    caption: 'Milkshake',
  },
  {
    src: '/photos/sundae.webp',
    alt: 'Taça de sundae com calda de chocolate, granulado e wafer',
    caption: 'Sundae',
  },
  {
    src: '/photos/banana-split.webp',
    alt: 'Banana split em taça alongada com três bolas, chantilly e cereja',
    caption: 'Banana Split',
  },
  {
    src: '/photos/acai.webp',
    alt: 'Tigela de açaí com granola, banana e morango',
    caption: 'Açaí',
  },
] as const;

// Everything the splash screen preloads before revealing the page.
export const dottyPreloadImages = [
  dottyLogoUrl,
  dottyPosterUrl,
  dottyFallbackUrl,
  dottyInteriorPhoto.src,
  ...dottyFlavorPhotos.map((photo) => photo.src),
  ...dottyGalleryPhotos.map((photo) => photo.src),
] as const;
