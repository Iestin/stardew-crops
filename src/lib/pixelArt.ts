/**
 * Tiny original pixel-art icons. Each row is a string; each character is one pixel,
 * looked up in the palette ('.' is transparent).
 */
export interface PixelArt {
  rows: string[]
  palette: Record<string, string>
}

export const FLOWER: PixelArt = {
  rows: [
    '...ppp...',
    '..pPPPp..',
    '.ppPyPpp.',
    '.pPyyyPp.',
    '.ppPyPpp.',
    '..pPPPp..',
    '...pgp...',
    '....g.gg.',
    '....g....',
  ],
  palette: { p: '#f6a5c8', P: '#d9558c', y: '#ffd84a', g: '#4f9a2a' },
}

export const SUN: PixelArt = {
  rows: [
    '....o....',
    '.o.....o.',
    '...yyy...',
    '..yyhyy..',
    'o.yhyyy.o',
    '..yyyyy..',
    '...yyy...',
    '.o.....o.',
    '....o....',
  ],
  palette: { y: '#ffc933', h: '#fff1a6', o: '#f08a24' },
}

export const LEAF: PixelArt = {
  rows: [
    '......oo.',
    '....oooo.',
    '...ooroo.',
    '..oorooo.',
    '.oorooo..',
    '.orooo...',
    '.roo.....',
    'b........',
    '.........',
  ],
  palette: { o: '#e8792b', r: '#a8461b', b: '#6b3a17' },
}

export const NOTEBOOK: PixelArt = {
  rows: [
    '.ddddddd.',
    '.dwwwwwd.',
    '.dwlllwd.',
    '.dwwwwwd.',
    '.dwlllwd.',
    '.dwwwwwd.',
    '.dwllwwd.',
    '.dwwwwwd.',
    '.ddddddd.',
  ],
  palette: { d: '#5a2e14', w: '#fff4d6', l: '#c9a46a' },
}

export const COIN: PixelArt = {
  rows: [
    '..dddd..',
    '.dyyyyd.',
    'dyhyyyod',
    'dyhyyyod',
    'dyyyyyod',
    'dyyyyood',
    '.dooood.',
    '..dddd..',
  ],
  palette: { d: '#9c5a14', y: '#f7c531', h: '#fff2a8', o: '#e0962a' },
}

/**
 * A tree whose leaves change with the season. Letters: k outline, c leaves, C dark leaves,
 * h light leaves, f blossoms/fruit, t/T trunk. Palettes are in TREE_PALETTES.
 */
export const TREE_ROWS = [
  '.....kkkkkk.....',
  '...kkchhhcckk...',
  '..kcchhhcccCck..',
  '.kcchhcfcccccCk.',
  '.kcchccccCccfCk.',
  'kccfccccccCccCCk',
  'kcccccCcfcccCcCk',
  'kchcCccccccfcCCk',
  'kcccccfcCccccCCk',
  '.kcCccccccCcCCk.',
  '.kccfcCcccccCCk.',
  '..kCCcccCcCCCk..',
  '...kkCCkkCCkk...',
  '......kTtk......',
  '......kTtk......',
  '......kTtk......',
  '.....kTTttk.....',
  '....kkTttTkk....',
]

const TRUNK = { k: '#2f3a17', t: '#8a5a2b', T: '#5e3a1a' }

export const TREE_PALETTES: Record<'spring' | 'summer' | 'fall', PixelArt['palette']> = {
  spring: { ...TRUNK, c: '#6fbf3f', C: '#4a9a2c', h: '#a5dc6a', f: '#f6a5c8' },
  summer: { ...TRUNK, c: '#3f9a2c', C: '#2c7420', h: '#6fbf3f', f: '#d8403a' },
  fall: { ...TRUNK, k: '#4a2410', c: '#e8792b', C: '#b8501e', h: '#f5b04a', f: '#ffd84a' },
}
