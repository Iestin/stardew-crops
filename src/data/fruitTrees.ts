import type { FruitTree } from '../lib/types'

// Values from memory of game 1.6; the wiki couldn't be fetched to double-check them.
export const fruitTrees: FruitTree[] = [
  { id: 'apricot', name: 'Apricot', season: 'spring', saplingPrice: 2000, saplingSource: 'pierre', fruitPrice: 50 },
  { id: 'cherry', name: 'Cherry', season: 'spring', saplingPrice: 3400, saplingSource: 'pierre', fruitPrice: 80 },
  { id: 'orange', name: 'Orange', season: 'summer', saplingPrice: 4000, saplingSource: 'pierre', fruitPrice: 100 },
  { id: 'peach', name: 'Peach', season: 'summer', saplingPrice: 6000, saplingSource: 'pierre', fruitPrice: 140 },
  { id: 'banana', name: 'Banana', season: 'summer', saplingPrice: 0, saplingSource: 'islandTrader', fruitPrice: 150, note: 'Sapling costs Dragon Teeth, not gold' },
  { id: 'mango', name: 'Mango', season: 'summer', saplingPrice: 0, saplingSource: 'islandTrader', fruitPrice: 130, note: 'Sapling costs Mussels, not gold' },
  { id: 'apple', name: 'Apple', season: 'fall', saplingPrice: 4000, saplingSource: 'pierre', fruitPrice: 100 },
  { id: 'pomegranate', name: 'Pomegranate', season: 'fall', saplingPrice: 6000, saplingSource: 'pierre', fruitPrice: 140 },
]
