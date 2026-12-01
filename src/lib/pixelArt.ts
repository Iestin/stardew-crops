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
