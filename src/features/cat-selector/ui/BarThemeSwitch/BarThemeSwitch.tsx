'use client';

import Image from 'next/image';

import { type BarThemeId, barThemes } from '@entities/cat';
import { useCustomizerStore } from '@features/customizer';
import { trackEvent } from '@shared/lib/analytics';
import { Button } from '@shared/ui/button';

import type { IBarThemeSwitchProps } from './types';

// Changes the on-site preview only; the extension has no message for its bar theme.
export function BarThemeSwitch({ labels }: IBarThemeSwitchProps) {
  const { barTheme, setBarTheme } = useCustomizerStore();

  function handleSelect(theme: BarThemeId) {
    if (theme === barTheme) return;

    setBarTheme(theme);
    trackEvent('theme_change', { theme });
  }

  return (
    <div role="group" aria-label={labels.heading} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-medium text-muted-foreground">{labels.heading}</span>
      {barThemes.map(({ id, bar }) => (
        <Button
          key={id}
          variant="outline"
          size="lg"
          aria-pressed={barTheme === id}
          onClick={() => handleSelect(id)}
          className="px-3 aria-pressed:border-[#80deea] dark:aria-pressed:border-[#80deea]"
        >
          <Image src={bar?.rainbow ?? '/rainbow.png'} alt="" width={18} height={18} className="size-4.5" unoptimized />
          {labels[id]}
        </Button>
      ))}
    </div>
  );
}
