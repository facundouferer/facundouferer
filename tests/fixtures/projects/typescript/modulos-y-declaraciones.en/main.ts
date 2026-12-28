import { toGrams, GRAMS_PER_CUP } from "./converter.js";
import type { Ingredient } from "./converter.js";

interface Line {
  ingredient: Ingredient;
  cups: number;
}

const recipe: Line[] = [
  { ingredient: "flour", cups: 2 },
  { ingredient: "sugar", cups: 0.5 },
  { ingredient: "oats", cups: 1.5 },
];

let total = 0;
for (const { ingredient, cups } of recipe) {
  const grams = toGrams(ingredient, cups);
  total += grams;
  console.log(`${ingredient}: ${cups} cup(s) = ${grams} g`);
}

console.log(`Total weight: ${total} g`);
console.log(`Known ingredients: ${Object.keys(GRAMS_PER_CUP).length}`);
