export function videoTimeForProgress(progress: number, duration: number) {
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  return Math.max(0, Math.min(1, progress)) * Math.max(0, duration - 0.05);
}
export function storyStage(progress: number) {
  return progress < 0.36 ? 0 : progress < 0.7 ? 1 : 2;
}
export const dottyAddress = 'Rua Aurélio Ribeiro, 279, Entre Rios de Minas, Minas Gerais, Brasil';
export const dottyMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dottyAddress)}`;
