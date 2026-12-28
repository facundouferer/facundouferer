function area(width: number, height: number): number {
  return width * height;
}

function litersNeeded(meters: number): number {
  return meters / 10;
}

function line(wall: string, width: number, height: number): string {
  const meters = area(width, height);
  return `${wall}: ${meters} m2, ${litersNeeded(meters).toFixed(1)} liters`;
}

const totalMeters: number = area(4, 3) + area(5, 3) + area(4, 2);
const pricePerLiter: number = 4200;

console.log("Paint estimate");
console.log(line("North wall", 4, 3));
console.log(line("East wall", 5, 3));
console.log(line("South wall", 4, 2));
console.log(`Total surface: ${totalMeters} m2`);
console.log(`Estimated cost: $${(litersNeeded(totalMeters) * pricePerLiter).toFixed(0)}`);
