export const GRAMS_PER_CUP = { flour: 120, sugar: 200, oats: 90 };

export function toGrams(ingredient, cups) {
  return GRAMS_PER_CUP[ingredient] * cups;
}
