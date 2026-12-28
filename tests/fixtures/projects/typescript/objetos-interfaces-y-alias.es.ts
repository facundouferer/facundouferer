interface Planta {
  readonly codigo: string;
  nombre: string;
  precio: number;
  stock: number;
  cuidado?: string;
}

function ficha(planta: Planta): string {
  return `${planta.codigo} ${planta.nombre}: $${planta.precio} x ${planta.stock} (${planta.cuidado ?? "sin indicaciones"})`;
}

function valorTotal(plantas: Planta[]): number {
  let total = 0;
  for (const planta of plantas) {
    total += planta.precio * planta.stock;
  }
  return total;
}

const vivero: Planta[] = [
  { codigo: "P1", nombre: "Lavanda", precio: 3500, stock: 8, cuidado: "pleno sol" },
  { codigo: "P2", nombre: "Helecho", precio: 4800, stock: 3 },
  { codigo: "P3", nombre: "Cactus", precio: 1900, stock: 0, cuidado: "poco riego" },
];

for (const planta of vivero) {
  console.log(ficha(planta));
}

for (const planta of vivero) {
  if (planta.stock === 0) {
    console.log(`Reponer: ${planta.nombre}`);
  }
}

console.log(`Valor del inventario: $${valorTotal(vivero)}`);
