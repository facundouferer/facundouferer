type Result<T> = { ok: true; value: T } | { ok: false; error: string };

interface WithId {
  id: number;
}

class Queue<T extends WithId> {
  private elements: T[] = [];

  add(element: T): void {
    this.elements.push(element);
  }

  serve(): Result<T> {
    const next = this.elements.shift();
    return next === undefined
      ? { ok: false, error: "no orders left" }
      : { ok: true, value: next };
  }

  get pending(): number {
    return this.elements.length;
  }
}

function countBy<T>(list: T[], key: (x: T) => string): Map<string, number> {
  const count = new Map<string, number>();
  for (const element of list) {
    const k = key(element);
    count.set(k, (count.get(k) ?? 0) + 1);
  }
  return count;
}

interface Order extends WithId {
  drink: string;
}

const orders: Order[] = [
  { id: 1, drink: "coffee" },
  { id: 2, drink: "tea" },
  { id: 3, drink: "coffee" },
];

const queue = new Queue<Order>();
for (const order of orders) {
  queue.add(order);
}

console.log(`Pending: ${queue.pending}`);
for (let i = 0; i < 4; i++) {
  const r = queue.serve();
  console.log(r.ok ? `Served #${r.value.id}: ${r.value.drink}` : `Notice: ${r.error}`);
}

for (const [drink, amount] of countBy(orders, (o) => o.drink)) {
  console.log(`${drink}: ${amount}`);
}
