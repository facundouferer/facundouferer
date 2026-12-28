export type Ingrediente = "harina" | "azucar" | "avena";

export declare const GRAMOS_POR_TAZA: Record<Ingrediente, number>;

export declare function aGramos(ingrediente: Ingrediente, tazas: number): number;
