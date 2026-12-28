const PUNTOS = { ganado: 3, empatado: 1, perdido: 0 } as const;
type Resultado = "ganado" | "empatado" | "perdido";
type Fila = [equipo: string, puntos: number];

function sumarPuntos(resultados: readonly Resultado[]): number {
  return resultados.reduce((total, r) => total + PUNTOS[r], 0);
}

const campania: [string, Resultado[]][] = [
  ["Pumas", ["ganado", "perdido", "empatado"]],
  ["Halcones", ["ganado", "ganado", "empatado"]],
  ["Lobos", ["perdido", "perdido", "ganado"]],
  ["Zorros", ["empatado", "ganado", "ganado"]],
];

const filas: Fila[] = campania.map(([equipo, resultados]) => [equipo, sumarPuntos(resultados)]);
const tabla = filas.toSorted((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

let puesto = 1;
for (const [equipo, puntos] of tabla) {
  console.log(`${puesto}. ${equipo}: ${puntos} pts`);
  puesto++;
}

console.log(`Primer equipo inscripto: ${filas[0]?.[0] ?? "ninguno"}`);
