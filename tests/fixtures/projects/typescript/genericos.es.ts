type Resultado<T> = { ok: true; valor: T } | { ok: false; error: string };

interface ConId {
  id: number;
}

class Cola<T extends ConId> {
  private elementos: T[] = [];

  agregar(elemento: T): void {
    this.elementos.push(elemento);
  }

  atender(): Resultado<T> {
    const siguiente = this.elementos.shift();
    return siguiente === undefined
      ? { ok: false, error: "no hay pedidos" }
      : { ok: true, valor: siguiente };
  }

  get pendientes(): number {
    return this.elementos.length;
  }
}

function contarPor<T>(lista: T[], clave: (x: T) => string): Map<string, number> {
  const cuenta = new Map<string, number>();
  for (const elemento of lista) {
    const k = clave(elemento);
    cuenta.set(k, (cuenta.get(k) ?? 0) + 1);
  }
  return cuenta;
}

interface Pedido extends ConId {
  bebida: string;
}

const pedidos: Pedido[] = [
  { id: 1, bebida: "café" },
  { id: 2, bebida: "té" },
  { id: 3, bebida: "café" },
];

const cola = new Cola<Pedido>();
for (const pedido of pedidos) {
  cola.agregar(pedido);
}

console.log(`Pendientes: ${cola.pendientes}`);
for (let i = 0; i < 4; i++) {
  const r = cola.atender();
  console.log(r.ok ? `Entregado #${r.valor.id}: ${r.valor.bebida}` : `Aviso: ${r.error}`);
}

for (const [bebida, cantidad] of contarPor(pedidos, (p) => p.bebida)) {
  console.log(`${bebida}: ${cantidad}`);
}
