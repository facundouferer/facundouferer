export type Ingredient = "flour" | "sugar" | "oats";

export declare const GRAMS_PER_CUP: Record<Ingredient, number>;

export declare function toGrams(ingredient: Ingredient, cups: number): number;
