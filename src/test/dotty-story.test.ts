import { describe, expect, it } from 'vitest';
import { dottyAddress, dottyMaps, storyStage, videoTimeForProgress, videoBackgroundAtTime } from '@/lib/dotty-story';
describe('Dotty scroll experience', () => {
  it('matches the actual video background and reverses its colors with the video', () => {
    expect(videoBackgroundAtTime(0)).toBe('rgb(225 229 228)');
    expect(videoBackgroundAtTime(5)).toBe('rgb(199 147 62)');
    expect(videoBackgroundAtTime(9.9)).toBe('rgb(213 108 33)');
    expect(videoBackgroundAtTime(0)).toBe('rgb(225 229 228)');
  });
  it('advances and reverses video time with scroll position', () => {
    expect(videoTimeForProgress(0, 10)).toBe(0);
    expect(videoTimeForProgress(0.8, 10)).toBeCloseTo(7.96);
    expect(videoTimeForProgress(0.2, 10)).toBeCloseTo(1.99);
    expect(videoTimeForProgress(1, 10)).toBeCloseTo(9.95);
  });
  it('keeps seeks inside the media duration', () => {
    expect(videoTimeForProgress(-1, 10)).toBe(0);
    expect(videoTimeForProgress(2, 10)).toBe(9.95);
    expect(videoTimeForProgress(0.5, NaN)).toBe(0);
  });
  it('orders the milk, ice cream and chocolate chapters', () => {
    expect(storyStage(0)).toBe(0);
    expect(storyStage(0.5)).toBe(1);
    expect(storyStage(0.9)).toBe(2);
  });
  it('uses the address visible in the provided reference for directions', () => {
    expect(dottyAddress).toBe('Rua Aurélio Ribeiro, 279, Entre Rios de Minas, Minas Gerais, Brasil');
    expect(new URL(dottyMaps).searchParams.get('query')).toBe(dottyAddress);
  });
});
