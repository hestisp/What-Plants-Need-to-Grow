export type GameScreen = 'HOME' | 'LEVEL_1' | 'LEVEL_2' | 'LEVEL_3' | 'LEVEL_4' | 'REWARD';

export const ENCOURAGEMENTS = [
  'Amazing!',
  'Excellent!',
  'You are a Little Scientist!',
  'Fantastic!',
  'Well Done!',
] as const;

export function pickEncouragement(index: number): string {
  return ENCOURAGEMENTS[index % ENCOURAGEMENTS.length];
}
