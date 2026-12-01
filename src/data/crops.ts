import type { Crop } from '../lib/types'

export const crops: Crop[] = [
  // Spring
  { id: 'blue-jazz', name: 'Blue Jazz', seasons: ['spring'], growthDays: 7, regrowDays: null, sellPrice: 50, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 30 }] },
  { id: 'cauliflower', name: 'Cauliflower', seasons: ['spring'], growthDays: 12, regrowDays: null, sellPrice: 175, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 80 }] },
  { id: 'coffee-bean', name: 'Coffee Bean', seasons: ['spring', 'summer'], growthDays: 10, regrowDays: 2, sellPrice: 15, yieldPerHarvest: 4, seedSources: [{ source: 'travelingCart', price: 2500 }, { source: 'found', price: 0 }] },
  { id: 'garlic', name: 'Garlic', seasons: ['spring'], growthDays: 4, regrowDays: null, sellPrice: 60, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 40 }], note: 'Year 2+' },
  { id: 'green-bean', name: 'Green Bean', seasons: ['spring'], growthDays: 10, regrowDays: 3, sellPrice: 40, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 60 }] },
  { id: 'kale', name: 'Kale', seasons: ['spring'], growthDays: 6, regrowDays: null, sellPrice: 110, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 70 }] },
  { id: 'parsnip', name: 'Parsnip', seasons: ['spring'], growthDays: 4, regrowDays: null, sellPrice: 35, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 20 }] },
  { id: 'potato', name: 'Potato', seasons: ['spring'], growthDays: 6, regrowDays: null, sellPrice: 80, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 50 }] },
  { id: 'rhubarb', name: 'Rhubarb', seasons: ['spring'], growthDays: 13, regrowDays: null, sellPrice: 220, yieldPerHarvest: 1, seedSources: [{ source: 'oasis', price: 100 }] },
  { id: 'strawberry', name: 'Strawberry', seasons: ['spring'], growthDays: 8, regrowDays: 4, sellPrice: 120, yieldPerHarvest: 1, seedSources: [{ source: 'eggFestival', price: 100 }], note: 'Seeds only sold on Spring 13' },
  { id: 'tulip', name: 'Tulip', seasons: ['spring'], growthDays: 6, regrowDays: null, sellPrice: 30, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 20 }] },
  { id: 'unmilled-rice', name: 'Unmilled Rice', seasons: ['spring'], growthDays: 8, regrowDays: null, sellPrice: 30, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 40 }], note: '6 days if planted next to water' },

  // Summer
  { id: 'blueberry', name: 'Blueberry', seasons: ['summer'], growthDays: 13, regrowDays: 4, sellPrice: 50, yieldPerHarvest: 3, seedSources: [{ source: 'pierre', price: 80 }] },
  { id: 'corn', name: 'Corn', seasons: ['summer', 'fall'], growthDays: 14, regrowDays: 4, sellPrice: 50, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 150 }] },
  { id: 'hops', name: 'Hops', seasons: ['summer'], growthDays: 11, regrowDays: 1, sellPrice: 25, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 60 }] },
  { id: 'hot-pepper', name: 'Hot Pepper', seasons: ['summer'], growthDays: 5, regrowDays: 3, sellPrice: 40, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 40 }] },
  { id: 'melon', name: 'Melon', seasons: ['summer'], growthDays: 12, regrowDays: null, sellPrice: 250, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 80 }] },
  { id: 'poppy', name: 'Poppy', seasons: ['summer'], growthDays: 7, regrowDays: null, sellPrice: 140, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 100 }] },
  { id: 'radish', name: 'Radish', seasons: ['summer'], growthDays: 6, regrowDays: null, sellPrice: 90, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 40 }] },
  { id: 'red-cabbage', name: 'Red Cabbage', seasons: ['summer'], growthDays: 9, regrowDays: null, sellPrice: 260, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 100 }], note: 'Year 2+' },
  { id: 'starfruit', name: 'Starfruit', seasons: ['summer'], growthDays: 13, regrowDays: null, sellPrice: 750, yieldPerHarvest: 1, seedSources: [{ source: 'oasis', price: 400 }] },
  { id: 'summer-spangle', name: 'Summer Spangle', seasons: ['summer'], growthDays: 8, regrowDays: null, sellPrice: 90, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 50 }] },
  { id: 'sunflower', name: 'Sunflower', seasons: ['summer', 'fall'], growthDays: 8, regrowDays: null, sellPrice: 80, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 200 }, { source: 'joja', price: 125 }] },
  { id: 'tomato', name: 'Tomato', seasons: ['summer'], growthDays: 11, regrowDays: 4, sellPrice: 60, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 50 }] },
  { id: 'wheat', name: 'Wheat', seasons: ['summer', 'fall'], growthDays: 4, regrowDays: null, sellPrice: 25, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 10 }] },

  // Fall
  { id: 'amaranth', name: 'Amaranth', seasons: ['fall'], growthDays: 7, regrowDays: null, sellPrice: 150, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 70 }] },
  { id: 'artichoke', name: 'Artichoke', seasons: ['fall'], growthDays: 8, regrowDays: null, sellPrice: 160, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 30 }], note: 'Year 2+' },
  { id: 'beet', name: 'Beet', seasons: ['fall'], growthDays: 6, regrowDays: null, sellPrice: 100, yieldPerHarvest: 1, seedSources: [{ source: 'oasis', price: 20 }] },
  { id: 'bok-choy', name: 'Bok Choy', seasons: ['fall'], growthDays: 4, regrowDays: null, sellPrice: 80, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 50 }] },
  { id: 'cranberries', name: 'Cranberries', seasons: ['fall'], growthDays: 7, regrowDays: 5, sellPrice: 75, yieldPerHarvest: 2, seedSources: [{ source: 'pierre', price: 240 }] },
  { id: 'eggplant', name: 'Eggplant', seasons: ['fall'], growthDays: 5, regrowDays: 5, sellPrice: 60, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 20 }] },
  { id: 'fairy-rose', name: 'Fairy Rose', seasons: ['fall'], growthDays: 12, regrowDays: null, sellPrice: 290, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 200 }] },
  { id: 'grape', name: 'Grape', seasons: ['fall'], growthDays: 10, regrowDays: 3, sellPrice: 80, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 60 }] },
  { id: 'pumpkin', name: 'Pumpkin', seasons: ['fall'], growthDays: 13, regrowDays: null, sellPrice: 320, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 100 }] },
  { id: 'yam', name: 'Yam', seasons: ['fall'], growthDays: 10, regrowDays: null, sellPrice: 160, yieldPerHarvest: 1, seedSources: [{ source: 'pierre', price: 60 }] },
]
