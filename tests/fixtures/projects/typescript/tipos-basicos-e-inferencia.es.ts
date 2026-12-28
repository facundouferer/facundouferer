function sumar(valores: number[]): number {
  let total = 0;
  for (const valor of valores) {
    total += valor;
  }
  return total;
}

function cumpleObjetivo(total: number, objetivo: number): boolean {
  return total >= objetivo;
}

const salidas = [12, 0, 25, 18, 0, 40, 7];
const largas: number[] = [];
let descansos = 0;

for (const km of salidas) {
  if (km === 0) {
    descansos += 1;
  }
  if (km >= 18) {
    largas.push(km);
  }
}

const total = sumar(salidas);

console.log(`Total: ${total} km`);
console.log(`Días de descanso: ${descansos}`);
console.log(`Salidas largas: ${largas.join(", ")}`);
console.log(`Promedio por salida: ${(total / (salidas.length - descansos)).toFixed(1)} km`);
console.log(`Objetivo de 100 km: ${cumpleObjetivo(total, 100)}`);
