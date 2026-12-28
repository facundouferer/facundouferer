interface Plant {
  readonly code: string;
  name: string;
  price: number;
  stock: number;
  care?: string;
}

function card(plant: Plant): string {
  return `${plant.code} ${plant.name}: $${plant.price} x ${plant.stock} (${plant.care ?? "no notes"})`;
}

function totalValue(plants: Plant[]): number {
  let total = 0;
  for (const plant of plants) {
    total += plant.price * plant.stock;
  }
  return total;
}

const nursery: Plant[] = [
  { code: "P1", name: "Lavender", price: 3500, stock: 8, care: "full sun" },
  { code: "P2", name: "Fern", price: 4800, stock: 3 },
  { code: "P3", name: "Cactus", price: 1900, stock: 0, care: "little water" },
];

for (const plant of nursery) {
  console.log(card(plant));
}

for (const plant of nursery) {
  if (plant.stock === 0) {
    console.log(`Restock: ${plant.name}`);
  }
}

console.log(`Inventory value: $${totalValue(nursery)}`);
