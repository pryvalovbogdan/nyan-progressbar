import { CatEntry, CatSection } from './types';

export const catSections: CatSection[] = [
  { id: 'kitties', icon: 'orange-cat-dancing.gif' },
  { id: 'doggies', icon: 'pug-running.gif' },
  { id: 'buddies', icon: 'purple-bat.gif' },
  // Drop previewOnly once the winter release is live in the stores: older versions
  // would save an unknown GIF and show a broken image on YouTube.
  { id: 'winter', icon: 'snowman-jump.gif', previewOnly: true },
];

export const catsData: Record<string, CatEntry> = {
  'black.gif': {
    src: 'black.gif',
    section: 'kitties',
    styles: { height: '34px', top: '-13px', topHover: '-16px', topMusic: '-1px' },
  },
  'catty.gif': {
    src: 'catty.gif',
    section: 'kitties',
    styles: { height: '20px', top: '-5px', topHover: '-8px', topMusic: '5px' },
  },
  'glitch-cat.gif': {
    src: 'glitch-cat.gif',
    section: 'kitties',
    styles: { height: '28px', top: '-13px', topHover: '-18px', topMusic: '-5px' },
  },
  'cute-cat.gif': {
    src: 'cute-cat.gif',
    section: 'kitties',
    styles: { height: '45px', top: '-23px', topHover: '-25px', topMusic: '-13px' },
  },
  'cute-kawaii.gif': {
    src: 'cute-kawaii.gif',
    section: 'kitties',
    styles: { height: '56px', top: '-42px', topHover: '-48px', topMusic: '-33px' },
  },
  'gatito.gif': {
    src: 'gatito.gif',
    section: 'kitties',
    styles: { height: '40px', top: '-28px', topHover: '-30px', topMusic: '-18px' },
  },
  'kitty-wigglez.gif': {
    src: 'kitty-wigglez.gif',
    section: 'kitties',
    styles: { height: '32px', top: '-17px', topHover: '-20px', topMusic: '-11px' },
  },
  'orange-cat-orange.gif': {
    src: 'orange-cat-orange.gif',
    section: 'kitties',
    styles: { height: '32px', top: '-17px', topHover: '-20px', topMusic: '-5px' },
  },
  'pixel-cat.gif': {
    src: 'pixel-cat.gif',
    section: 'kitties',
    styles: { height: '32px', top: '-17px', topHover: '-20px', topMusic: '-7px' },
  },
  'cat-garfield.gif': {
    src: 'cat-garfield.gif',
    section: 'kitties',
    styles: { height: '42px', top: '-25px', topHover: '-28px', topMusic: '-14px' },
  },
  'white-cat.gif': {
    src: 'white-cat.gif',
    section: 'kitties',
    styles: { height: '37px', top: '-17px', topHover: '-20px', topMusic: '-7px' },
  },
  'orange-cat-dancing.gif': {
    src: 'orange-cat-dancing.gif',
    section: 'kitties',
    styles: { height: '40px', top: '-23px', topHover: '-25px', topMusic: '-15px' },
  },
  'rolling-cat.gif': {
    src: 'rolling-cat.gif',
    section: 'kitties',
    styles: { height: '30px', top: '-16px', topHover: '-19px', topMusic: '-5px' },
  },
  'cat-cats.gif': {
    src: 'cat-cats.gif',
    section: 'kitties',
    styles: { height: '40px', top: '-24px', topHover: '-27px', topMusic: '-13px' },
  },
  'cat-cute.gif': {
    src: 'cat-cute.gif',
    section: 'kitties',
    styles: { height: '34px', top: '-19px', topHover: '-22px', topMusic: '-8px' },
  },
  'cat-in-a-scarf.gif': {
    src: 'cat-in-a-scarf.gif',
    section: 'kitties',
    styles: { height: '38px', top: '-22px', topHover: '-25px', topMusic: '-11px' },
  },
  'cat-walking.gif': {
    src: 'cat-walking.gif',
    section: 'kitties',
    styles: { height: '34px', top: '-19px', topHover: '-22px', topMusic: '-8px' },
  },
  'cute-cat-cartoon.gif': {
    src: 'cute-cat-cartoon.gif',
    section: 'kitties',
    styles: { height: '38px', top: '-21px', topHover: '-24px', topMusic: '-10px' },
  },
  'happy-cat.gif': {
    src: 'happy-cat.gif',
    section: 'kitties',
    styles: { height: '40px', top: '-24px', topHover: '-27px', topMusic: '-13px' },
  },
  'kitty-scratch.gif': {
    src: 'kitty-scratch.gif',
    section: 'kitties',
    styles: { height: '38px', top: '-23px', topHover: '-26px', topMusic: '-12px' },
  },
  'shadow-cat.gif': {
    src: 'shadow-cat.gif',
    section: 'kitties',
    styles: { height: '36px', top: '-20px', topHover: '-23px', topMusic: '-9px' },
  },
  'pixel-corgi.gif': {
    src: 'pixel-corgi.gif',
    section: 'doggies',
    styles: { height: '40px', top: '-22px', topHover: '-25px', topMusic: '-11px' },
  },
  'puppy-love.gif': {
    src: 'puppy-love.gif',
    section: 'doggies',
    styles: { height: '38px', top: '-21px', topHover: '-24px', topMusic: '-10px' },
  },
  'pug-running.gif': {
    src: 'pug-running.gif',
    section: 'doggies',
    styles: { height: '40px', top: '-22px', topHover: '-25px', topMusic: '-11px' },
  },
  'fox-music.gif': {
    src: 'fox-music.gif',
    section: 'buddies',
    styles: { height: '26px', top: '-14px', topHover: '-17px', topMusic: '-3px' },
  },
  'fawn-run.gif': {
    src: 'fawn-run.gif',
    section: 'buddies',
    styles: { height: '38px', top: '-21px', topHover: '-24px', topMusic: '-10px' },
  },
  'purple-bat.gif': {
    src: 'purple-bat.gif',
    section: 'buddies',
    styles: { height: '38px', top: '-21px', topHover: '-24px', topMusic: '-10px' },
  },
  'rainbow-bird.gif': {
    src: 'rainbow-bird.gif',
    section: 'buddies',
    styles: { height: '40px', top: '-22px', topHover: '-25px', topMusic: '-11px' },
  },
  'ramen-shark.gif': {
    src: 'ramen-shark.gif',
    section: 'buddies',
    styles: { height: '36px', top: '-20px', topHover: '-23px', topMusic: '-9px' },
  },
  'snowman-jump.gif': {
    src: 'snowman-jump.gif',
    section: 'winter',
    styles: { height: '42px', top: '-23px', topHover: '-26px', topMusic: '-12px' },
  },
  'snowman-melting.gif': {
    src: 'snowman-melting.gif',
    section: 'winter',
    styles: { height: '36px', top: '-20px', topHover: '-23px', topMusic: '-9px' },
  },
  'penguin-slide.gif': {
    src: 'penguin-slide.gif',
    section: 'winter',
    styles: { height: '32px', top: '-18px', topHover: '-21px', topMusic: '-7px' },
  },
  'penguin-spin.gif': {
    src: 'penguin-spin.gif',
    section: 'winter',
    styles: { height: '36px', top: '-20px', topHover: '-23px', topMusic: '-9px' },
  },
  'penguin-ice-cream.gif': {
    src: 'penguin-ice-cream.gif',
    section: 'winter',
    styles: { height: '36px', top: '-20px', topHover: '-23px', topMusic: '-9px' },
  },
  'penguin-candy-cane.gif': {
    src: 'penguin-candy-cane.gif',
    section: 'winter',
    styles: { height: '30px', top: '-17px', topHover: '-20px', topMusic: '-6px' },
  },
  'wolf-howl.gif': {
    src: 'wolf-howl.gif',
    section: 'winter',
    styles: { height: '36px', top: '-20px', topHover: '-23px', topMusic: '-9px' },
  },
  'wolf-moonlight.gif': {
    src: 'wolf-moonlight.gif',
    section: 'winter',
    styles: { height: '36px', top: '-20px', topHover: '-23px', topMusic: '-9px' },
  },
  'gift-box.gif': {
    src: 'gift-box.gif',
    section: 'winter',
    styles: { height: '34px', top: '-19px', topHover: '-22px', topMusic: '-8px' },
  },
};

export const catsList = Object.values(catsData);

export function isPreviewOnlyCat(src: string): boolean {
  const section = catsData[src]?.section;

  return catSections.some(({ id, previewOnly }) => id === section && previewOnly);
}
