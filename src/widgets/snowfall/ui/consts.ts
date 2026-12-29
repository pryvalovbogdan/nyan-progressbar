interface ISnowflake {
  x: string;
  size: string;
  drift: string;
  duration: string;
  delay: string;
  opacity: number;
}

const FLAKE_COUNT = 40;

// Spreads values evenly over 0..1 without Math.random, so every render matches.
function spread(index: number, step: number): number {
  return ((index + 1) * step) % 1;
}

export const SNOWFLAKES: ISnowflake[] = Array.from({ length: FLAKE_COUNT }, (_, i) => {
  // Bigger flakes read as closer: they fall faster and look more solid.
  const depth = spread(i, 0.7549);
  const duration = 18 - depth * 9;

  return {
    x: `${(spread(i, 0.618) * 100).toFixed(1)}%`,
    size: `${Math.round(8 + depth * 12)}px`,
    drift: `${Math.round((spread(i, 0.5698) - 0.5) * 120)}px`,
    duration: `${duration.toFixed(1)}s`,
    // Negative delay: the snow is already mid-fall when it appears.
    delay: `-${(spread(i, 0.4142) * duration).toFixed(1)}s`,
    opacity: Number((0.35 + depth * 0.45).toFixed(2)),
  };
});
