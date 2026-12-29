export interface CatStyles {
  height: string;
  top: string;
  topHover: string;
  topMusic: string;
}

export type CatSectionId = 'kitties' | 'doggies' | 'buddies' | 'winter';

export type BarThemeId = 'default' | 'winter';

export interface BarTheme {
  id: BarThemeId;
  cat: string;
  /** Bar images, or null for the plain rainbow gradient. */
  bar: { rainbow: string; sky: string } | null;
}

export interface CatSection {
  id: CatSectionId;
  icon: string;
  /** Cats that not every installed extension version ships; never sent to the extension. */
  previewOnly?: boolean;
}

export interface CatEntry {
  src: string;
  section: CatSectionId;
  styles: CatStyles;
}
