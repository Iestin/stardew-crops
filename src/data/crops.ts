import type { Crop } from '../lib/types'

export const crops = [
  // Spring
  { id: 'blue-jazz', name: 'Blue Jazz', seasons: ['spring'], growthDays: 7, regrowDays: null, seedPrice: 30, sellPrice: 50, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'cauliflower', name: 'Cauliflower', seasons: ['spring'], growthDays: 12, regrowDays: null, seedPrice: 80, sellPrice: 175, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'coffee-bean', name: 'Coffee Bean', seasons: ['spring', 'summer'], growthDays: 10, regrowDays: 2, seedPrice: 2500, sellPrice: 15, yieldPerHarvest: 4, seedSource: 'travelingCart' },
  { id: 'garlic', name: 'Garlic', seasons: ['spring'], growthDays: 4, regrowDays: null, seedPrice: 40, sellPrice: 60, yieldPerHarvest: 1, seedSource: 'pierre', note: 'Year 2+' },
  { id: 'green-bean', name: 'Green Bean', seasons: ['spring'], growthDays: 10, regrowDays: 3, seedPrice: 60, sellPrice: 40, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'kale', name: 'Kale', seasons: ['spring'], growthDays: 6, regrowDays: null, seedPrice: 70, sellPrice: 110, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'parsnip', name: 'Parsnip', seasons: ['spring'], growthDays: 4, regrowDays: null, seedPrice: 20, sellPrice: 35, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'potato', name: 'Potato', seasons: ['spring'], growthDays: 6, regrowDays: null, seedPrice: 50, sellPrice: 80, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'rhubarb', name: 'Rhubarb', seasons: ['spring'], growthDays: 13, regrowDays: null, seedPrice: 100, sellPrice: 220, yieldPerHarvest: 1, seedSource: 'oasis' },
  { id: 'strawberry', name: 'Strawberry', seasons: ['spring'], growthDays: 8, regrowDays: 4, seedPrice: 100, sellPrice: 120, yieldPerHarvest: 1, seedSource: 'eggFestival', note: 'Seeds only sold on Spring 13' },
  { id: 'tulip', name: 'Tulip', seasons: ['spring'], growthDays: 6, regrowDays: null, seedPrice: 20, sellPrice: 30, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'unmilled-rice', name: 'Unmilled Rice', seasons: ['spring'], growthDays: 8, regrowDays: null, seedPrice: 40, sellPrice: 30, yieldPerHarvest: 1, seedSource: 'pierre', note: '6 days if planted next to water' },

  // Summer
  { id: 'blueberry', name: 'Blueberry', seasons: ['summer'], growthDays: 13, regrowDays: 4, seedPrice: 80, sellPrice: 50, yieldPerHarvest: 3, seedSource: 'pierre' },
  { id: 'corn', name: 'Corn', seasons: ['summer', 'fall'], growthDays: 14, regrowDays: 4, seedPrice: 150, sellPrice: 50, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'hops', name: 'Hops', seasons: ['summer'], growthDays: 11, regrowDays: 1, seedPrice: 60, sellPrice: 25, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'hot-pepper', name: 'Hot Pepper', seasons: ['summer'], growthDays: 5, regrowDays: 3, seedPrice: 40, sellPrice: 40, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'melon', name: 'Melon', seasons: ['summer'], growthDays: 12, regrowDays: null, seedPrice: 80, sellPrice: 250, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'poppy', name: 'Poppy', seasons: ['summer'], growthDays: 7, regrowDays: null, seedPrice: 100, sellPrice: 140, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'radish', name: 'Radish', seasons: ['summer'], growthDays: 6, regrowDays: null, seedPrice: 40, sellPrice: 90, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'red-cabbage', name: 'Red Cabbage', seasons: ['summer'], growthDays: 9, regrowDays: null, seedPrice: 100, sellPrice: 260, yieldPerHarvest: 1, seedSource: 'pierre', note: 'Year 2+' },
  { id: 'starfruit', name: 'Starfruit', seasons: ['summer'], growthDays: 13, regrowDays: null, seedPrice: 400, sellPrice: 750, yieldPerHarvest: 1, seedSource: 'oasis' },
  { id: 'summer-spangle', name: 'Summer Spangle', seasons: ['summer'], growthDays: 8, regrowDays: null, seedPrice: 50, sellPrice: 90, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'sunflower', name: 'Sunflower', seasons: ['summer', 'fall'], growthDays: 8, regrowDays: null, seedPrice: 200, sellPrice: 80, yieldPerHarvest: 1, seedSource: 'pierre', note: '125g at JojaMart' },
  { id: 'tomato', name: 'Tomato', seasons: ['summer'], growthDays: 11, regrowDays: 4, seedPrice: 50, sellPrice: 60, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'wheat', name: 'Wheat', seasons: ['summer', 'fall'], growthDays: 4, regrowDays: null, seedPrice: 10, sellPrice: 25, yieldPerHarvest: 1, seedSource: 'pierre' },

  // Fall
  { id: 'amaranth', name: 'Amaranth', seasons: ['fall'], growthDays: 7, regrowDays: null, seedPrice: 70, sellPrice: 150, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'artichoke', name: 'Artichoke', seasons: ['fall'], growthDays: 8, regrowDays: null, seedPrice: 30, sellPrice: 160, yieldPerHarvest: 1, seedSource: 'pierre', note: 'Year 2+' },
  { id: 'beet', name: 'Beet', seasons: ['fall'], growthDays: 6, regrowDays: null, seedPrice: 20, sellPrice: 100, yieldPerHarvest: 1, seedSource: 'oasis' },
  { id: 'bok-choy', name: 'Bok Choy', seasons: ['fall'], growthDays: 4, regrowDays: null, seedPrice: 50, sellPrice: 80, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'cranberries', name: 'Cranberries', seasons: ['fall'], growthDays: 7, regrowDays: 5, seedPrice: 240, sellPrice: 75, yieldPerHarvest: 2, seedSource: 'pierre' },
  { id: 'eggplant', name: 'Eggplant', seasons: ['fall'], growthDays: 5, regrowDays: 5, seedPrice: 20, sellPrice: 60, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'fairy-rose', name: 'Fairy Rose', seasons: ['fall'], growthDays: 12, regrowDays: null, seedPrice: 200, sellPrice: 290, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'grape', name: 'Grape', seasons: ['fall'], growthDays: 10, regrowDays: 3, seedPrice: 60, sellPrice: 80, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'pumpkin', name: 'Pumpkin', seasons: ['fall'], growthDays: 13, regrowDays: null, seedPrice: 100, sellPrice: 320, yieldPerHarvest: 1, seedSource: 'pierre' },
  { id: 'yam', name: 'Yam', seasons: ['fall'], growthDays: 10, regrowDays: null, seedPrice: 60, sellPrice: 160, yieldPerHarvest: 1, seedSource: 'pierre' },
] satisfies Crop[]
