// Media served from /public (Vite copies it to the site root).
export const dottyVideoUrl = '/dotty-experience.mp4';
export const dottyPosterUrl = '/dotty-milk.jpg'; // first frame of the video
export const dottyFallbackUrl = '/dotty-cone.jpg'; // last frame of the video

// Fictional gallery photos (generated illustrations, not the shop's real photos).
export const dottyGalleryPhotos = [
  {
    src: '/gallery/casquinha-tres-bolas.webp',
    alt: 'Casquinha com três bolas de sorvete e uma cereja',
    caption: 'Casquinha',
  },
  {
    src: '/gallery/milkshake-chantilly.webp',
    alt: 'Milkshake de morango com chantilly, cereja e canudo listrado',
    caption: 'Milkshake',
  },
  {
    src: '/gallery/picoles-artesanais.webp',
    alt: 'Picolés artesanais coloridos de morango, manga, chocolate e limão',
    caption: 'Picolés',
  },
  {
    src: '/gallery/sundae-chocolate.webp',
    alt: 'Taça de sundae com calda de chocolate, granulado e wafer',
    caption: 'Sundae',
  },
] as const;
