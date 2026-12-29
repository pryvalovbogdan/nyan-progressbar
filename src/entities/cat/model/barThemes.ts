import { catSections } from './cats';
import type { BarTheme, BarThemeId, CatSection } from './types';

export const DEFAULT_BAR_THEME: BarThemeId = 'default';

// Mirrors BAR_THEMES in the extension: switching theme also picks the theme's cat.
export const barThemes: BarTheme[] = [
  { id: 'default', cat: 'catty.gif', bar: null },
  {
    id: 'winter',
    cat: 'penguin-ice-cream.gif',
    bar: { rainbow: '/themes/winter-rainbow.png', sky: '/themes/winter-sky.gif' },
  },
];

export function isBarThemeId(value: unknown): value is BarThemeId {
  return barThemes.some(theme => theme.id === value);
}

export function getBarTheme(id: BarThemeId): BarTheme {
  return barThemes.find(theme => theme.id === id) ?? barThemes[0];
}

// A seasonal theme shows its own section first; otherwise the default order.
export function orderSections(theme: BarThemeId): CatSection[] {
  return [...catSections].sort((a, b) => Number(b.id === theme) - Number(a.id === theme));
}
