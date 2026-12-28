import { aGramos, GRAMOS_POR_TAZA } from "./conversor.js";
import type { Ingrediente } from "./conversor.js";

interface Renglon {
  ingrediente: Ingrediente;
  tazas: number;
}

const receta: Renglon[] = [
  { ingrediente: "harina", tazas: 2 },
  { ingrediente: "azucar", tazas: 0.5 },
  { ingrediente: "avena", tazas: 1.5 },
];

let total = 0;
for (const { ingrediente, tazas } of receta) {
  const gramos = aGramos(ingrediente, tazas);
  total += gramos;
  console.log(`${ingrediente}: ${tazas} taza(s) = ${gramos} g`);
}

console.log(`Peso total: ${total} g`);
console.log(`Ingredientes conocidos: ${Object.keys(GRAMOS_POR_TAZA).length}`);
