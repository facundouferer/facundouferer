export const GRAMOS_POR_TAZA = { harina: 120, azucar: 200, avena: 90 };

export function aGramos(ingrediente, tazas) {
  return GRAMOS_POR_TAZA[ingrediente] * tazas;
}
