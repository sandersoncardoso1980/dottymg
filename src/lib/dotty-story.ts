import { videoBackgroundSamples } from './dotty-video-colors';

export function videoBackgroundAtTime(time: number) {
  const samplePosition = Math.max(0, Math.min(videoBackgroundSamples.length - 1, Number.isFinite(time) ? time * 10 : 0));
  const index = Math.floor(samplePosition);
  const first = videoBackgroundSamples[index];
  const next = videoBackgroundSamples[index + 1] ?? first;
  if (!first || !next) return 'rgb(225 229 228)';
  const channels = first.map((channel, i) => Math.round(channel + ((next[i] ?? channel) - channel) * (samplePosition - index)));
  return `rgb(${channels.join(' ')})`;
}

export function videoTimeForProgress(progress: number, duration: number) {
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  return Math.max(0, Math.min(1, progress)) * Math.max(0, duration - 0.05);
}
export function storyStage(progress: number) {
  return progress < 0.36 ? 0 : progress < 0.7 ? 1 : 2;
}
export const dottyAddress = 'Rua Aurélio Ribeiro, 279, Entre Rios de Minas, Minas Gerais, Brasil';
export const dottyMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dottyAddress)}`;
