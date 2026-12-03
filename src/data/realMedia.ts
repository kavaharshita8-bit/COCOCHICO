export type RealPhotoKey = 'exterior' | 'mobileCafe' | 'coldCoffee' | 'interior';

export interface RealPhotoSlot {
  key: RealPhotoKey;
  src: string;
  title: string;
  caption: string;
  filenameHint: string;
  badgeText: string;
}

export const REAL_PHOTO_SLOTS: Record<RealPhotoKey, RealPhotoSlot> = {
  exterior: {
    key: 'exterior',
    src: '/media/cocochico-exterior.jpg',
    title: 'COCOCHICO CAFÉ EXTERIOR',
    caption:
      'Illuminated COCOCHICO signboard, stone-textured facade, warm decorative lights, and lush entrance plants.',
    filenameHint: 'public/media/cocochico-exterior.jpg',
    badgeText: 'PHOTO 1 · EXTERIOR',
  },
  mobileCafe: {
    key: 'mobileCafe',
    src: '/media/cocochico-mobile-cafe.jpg',
    title: 'COCOCHICO ON WHEELS',
    caption:
      'Our branded COCOCHICO mobile coffee van bringing handcrafted coffee across Bhavnagar.',
    filenameHint: 'public/media/cocochico-mobile-cafe.jpg',
    badgeText: 'PHOTO 2 · MOBILE CAFÉ',
  },
  coldCoffee: {
    key: 'coldCoffee',
    src: '/media/cocochico-cold-coffee.jpg',
    title: 'SIGNATURE COLD COFFEE',
    caption:
      'Real branded COCOCHICO chilled coffee cup crafted for bold flavor and smooth refreshment.',
    filenameHint: 'public/media/cocochico-cold-coffee.jpg',
    badgeText: 'PHOTO 3 · COLD COFFEE',
  },
  interior: {
    key: 'interior',
    src: '/media/cocochico-interior.jpg',
    title: 'INSIDE COCOCHICO CAFÉ',
    caption:
      'Warm hospitality at the espresso counter with glowing menu boards and architectural lighting.',
    filenameHint: 'public/media/cocochico-interior.jpg',
    badgeText: 'PHOTO 4 · INTERIOR',
  },
};

export interface CoffeeVideoChapter {
  label: string;
  time: number;
}

export const COFFEE_VIDEO_CONFIG = {
  src: '/media/coffee-making.mp4',
  poster: '/media/cocochico-interior.jpg',
  filenameHint: 'public/media/coffee-making.mp4',
  overlayHeadline: 'CRAFTED WITH PASSION. SERVED WITH LOVE.',
  scenes: [
    '01. Fresh Roasted Beans',
    '02. Precision Grinding',
    '03. Espresso Extraction',
    '04. Steaming & Milk Art',
    '05. Iced Coffee Pour',
  ],
  chapters: [
    { label: '01 · Roasted Beans', time: 0 },
    { label: '02 · Precision Grind', time: 2.5 },
    { label: '03 · Espresso Pull', time: 5.0 },
    { label: '04 · Silk Microfoam', time: 7.5 },
    { label: '05 · Latte Art', time: 10.0 },
    { label: '06 · Iced Pour', time: 14.8 },
  ] as CoffeeVideoChapter[],
} as const;
