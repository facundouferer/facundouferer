function area(ancho: number, alto: number): number {
  return ancho * alto;
}

function litrosNecesarios(metros: number): number {
  return metros / 10;
}

function renglon(pared: string, ancho: number, alto: number): string {
  const metros = area(ancho, alto);
  return `${pared}: ${metros} m2, ${litrosNecesarios(metros).toFixed(1)} litros`;
}

const totalMetros: number = area(4, 3) + area(5, 3) + area(4, 2);
const precioPorLitro: number = 4200;

console.log("Presupuesto de pintura");
console.log(renglon("Pared norte", 4, 3));
console.log(renglon("Pared este", 5, 3));
console.log(renglon("Pared sur", 4, 2));
console.log(`Superficie total: ${totalMetros} m2`);
console.log(`Costo estimado: $${(litrosNecesarios(totalMetros) * precioPorLitro).toFixed(0)}`);
