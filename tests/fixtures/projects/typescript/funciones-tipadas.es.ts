type Zona = "local" | "nacional";
type Tarifa = (kilos: number) => number;

function imposible(valor: never): never {
  throw new Error(`Zona no contemplada: ${valor}`);
}

function tarifaDe(zona: Zona): Tarifa {
  switch (zona) {
    case "local":
      return (kilos) => 1500 + kilos * 200;
    case "nacional":
      return (kilos) => 3000 + kilos * 450;
    default:
      return imposible(zona);
  }
}

function pesoTotal(...bultos: number[]): number {
  return bultos.reduce((total, kilos) => total + kilos, 0);
}

function cotizar(destino: string, zona: Zona, kilos: number, recargo = 0, nota?: string): string {
  const costo = tarifaDe(zona)(kilos) + recargo;
  const linea = `${destino} (${zona}, ${kilos} kg): $${costo}`;
  return nota === undefined ? linea : `${linea} - ${nota}`;
}

console.log(cotizar("Corrientes", "local", pesoTotal(2, 3)));
console.log(cotizar("Salta", "nacional", pesoTotal(4), 800));
console.log(cotizar("Ushuaia", "nacional", pesoTotal(1, 1, 6), 0, "frágil"));
console.log(cotizar("Resistencia", "local", pesoTotal()));
