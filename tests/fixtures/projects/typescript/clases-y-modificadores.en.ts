interface Rentable {
  rent(hours: number): number;
  describe(): string;
}

abstract class Vehicle implements Rentable {
  readonly code: string;
  private earned = 0;
  static rentals = 0;

  constructor(code: string) {
    this.code = code;
  }

  abstract pricePerHour(): number;

  rent(hours: number): number {
    const cost = hours * this.pricePerHour();
    this.earned += cost;
    Vehicle.rentals++;
    return cost;
  }

  describe(): string {
    return `${this.code}: $${this.earned} earned`;
  }
}

class Bicycle extends Vehicle {
  override pricePerHour(): number {
    return 800;
  }
}

class Scooter extends Vehicle {
  override pricePerHour(): number {
    return 1200;
  }

  override describe(): string {
    return `${super.describe()} (electric)`;
  }
}

const bike = new Bicycle("B-01");
const scooter = new Scooter("S-07");

console.log(`Rental ${bike.code}: $${bike.rent(3)}`);
console.log(`Rental ${scooter.code}: $${scooter.rent(2)}`);
console.log(`Rental ${bike.code}: $${bike.rent(1)}`);

const fleet: Rentable[] = [bike, scooter];
for (const vehicle of fleet) {
  console.log(vehicle.describe());
}

console.log(`Rentals today: ${Vehicle.rentals}`);
