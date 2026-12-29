import type { BarThemeId, CatSectionId } from '@entities/cat';

export interface IScrubberGalleryProps {
  installTooltip?: string;
  uploadLabel?: string;
  sectionLabels: Record<CatSectionId, string>;
  themeLabels: { heading: string } & Record<BarThemeId, string>;
  isMainPage?: boolean;
}
