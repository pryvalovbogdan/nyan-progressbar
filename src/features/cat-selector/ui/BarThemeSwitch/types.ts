import type { BarThemeId } from '@entities/cat';

export interface IBarThemeSwitchProps {
  labels: { heading: string } & Record<BarThemeId, string>;
}
