function sum(values: number[]): number {
  let total = 0;
  for (const value of values) {
    total += value;
  }
  return total;
}

function meetsGoal(total: number, goal: number): boolean {
  return total >= goal;
}

const rides = [12, 0, 25, 18, 0, 40, 7];
const longRides: number[] = [];
let restDays = 0;

for (const km of rides) {
  if (km === 0) {
    restDays += 1;
  }
  if (km >= 18) {
    longRides.push(km);
  }
}

const total = sum(rides);

console.log(`Total: ${total} km`);
console.log(`Rest days: ${restDays}`);
console.log(`Long rides: ${longRides.join(", ")}`);
console.log(`Average per ride: ${(total / (rides.length - restDays)).toFixed(1)} km`);
console.log(`100 km goal: ${meetsGoal(total, 100)}`);
