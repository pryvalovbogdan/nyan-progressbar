'use client';

import { Snowflake } from 'lucide-react';
import { useEffect } from 'react';

import { useCustomizerStore } from '@features/customizer';

import { SNOWFLAKES } from './consts';

export function Snowfall() {
  const isWinter = useCustomizerStore(state => state.barTheme === 'winter');
  const hydrateBarTheme = useCustomizerStore(state => state.hydrateBarTheme);

  // Lives in the layout, so the saved theme is restored on every page.
  useEffect(() => {
    hydrateBarTheme();
  }, [hydrateBarTheme]);

  if (!isWinter) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden text-sky-400 animate-in fade-in-0 duration-700 motion-reduce:hidden dark:text-sky-100"
    >
      {SNOWFLAKES.map(({ x, size, drift, duration, delay, opacity }) => (
        <Snowflake
          key={x}
          className="snowflake max-sm:even:hidden"
          style={
            {
              '--flake-x': x,
              '--flake-size': size,
              '--flake-drift': drift,
              '--flake-duration': duration,
              '--flake-delay': delay,
              '--flake-opacity': opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
