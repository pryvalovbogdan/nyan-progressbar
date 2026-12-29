'use client';

import { create } from 'zustand';

import {
  type BarThemeId,
  DEFAULT_BAR_THEME,
  catsData,
  catsList,
  getBarTheme,
  isBarThemeId,
  isPreviewOnlyCat,
} from '@entities/cat';

const DEFAULT_CAT = catsList[0];
const BAR_THEME_STORAGE_KEY = 'nyan:bar-theme';

function readStoredBarTheme(): BarThemeId | null {
  try {
    const stored = localStorage.getItem(BAR_THEME_STORAGE_KEY);

    return isBarThemeId(stored) ? stored : null;
  } catch {
    return null;
  }
}

function persistBarTheme(theme: BarThemeId): void {
  try {
    localStorage.setItem(BAR_THEME_STORAGE_KEY, theme);
  } catch {
    // localStorage may be unavailable (private mode, quota); fail silently
  }
}

interface CustomizerStore {
  selectedCat: string;
  customGif: string | null;
  height: number;
  top: number;
  barTheme: BarThemeId;
  barThemeHydrated: boolean;
  /** The previewed cat was not sent to the extension, so its position must not be either. */
  previewOnly: boolean;
  setBarTheme: (theme: BarThemeId) => void;
  /** Restores the saved theme. Runs once, after mount, so the server markup still matches. */
  hydrateBarTheme: () => void;
  setSelectedCat: (src: string) => void;
  setCustomGif: (base64: string) => void;
  loadCustomGif: (base64: string) => void;
  setHeight: (h: number) => void;
  setTop: (t: number) => void;
}

export const useCustomizerStore = create<CustomizerStore>((set, get) => ({
  selectedCat: DEFAULT_CAT.src,
  customGif: null,
  height: parseInt(DEFAULT_CAT.styles.height),
  top: parseInt(DEFAULT_CAT.styles.top),
  barTheme: DEFAULT_BAR_THEME,
  barThemeHydrated: false,
  previewOnly: false,

  setBarTheme: theme => {
    get().setSelectedCat(getBarTheme(theme).cat);
    set({ barTheme: theme, previewOnly: true });
    persistBarTheme(theme);
  },

  hydrateBarTheme: () => {
    if (get().barThemeHydrated) return;

    set({ barThemeHydrated: true });

    const stored = readStoredBarTheme();

    if (!stored || stored === get().barTheme) return;

    // A cat picked on another page before this ran wins over the theme's own cat.
    if (get().selectedCat === DEFAULT_CAT.src) {
      get().setBarTheme(stored);
    } else {
      set({ barTheme: stored });
    }
  },

  setSelectedCat: src => {
    const cat = catsData[src];

    set({
      selectedCat: src,
      height: cat ? parseInt(cat.styles.height) : 28,
      top: cat ? parseInt(cat.styles.top) : -13,
      previewOnly: isPreviewOnlyCat(src),
    });
  },

  setCustomGif: base64 =>
    set({ customGif: base64, selectedCat: '__custom__', height: 28, top: -13, previewOnly: false }),
  loadCustomGif: base64 => set({ customGif: base64 }),

  setHeight: h => set({ height: h }),
  setTop: t => set({ top: t }),
}));
