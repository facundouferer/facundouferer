type Zone = "local" | "national";
type Rate = (kilos: number) => number;

function impossible(value: never): never {
  throw new Error(`Unhandled zone: ${value}`);
}

function rateFor(zone: Zone): Rate {
  switch (zone) {
    case "local":
      return (kilos) => 1500 + kilos * 200;
    case "national":
      return (kilos) => 3000 + kilos * 450;
    default:
      return impossible(zone);
  }
}

function totalWeight(...parcels: number[]): number {
  return parcels.reduce((total, kilos) => total + kilos, 0);
}

function quote(destination: string, zone: Zone, kilos: number, surcharge = 0, note?: string): string {
  const cost = rateFor(zone)(kilos) + surcharge;
  const line = `${destination} (${zone}, ${kilos} kg): $${cost}`;
  return note === undefined ? line : `${line} - ${note}`;
}

console.log(quote("Corrientes", "local", totalWeight(2, 3)));
console.log(quote("Salta", "national", totalWeight(4), 800));
console.log(quote("Ushuaia", "national", totalWeight(1, 1, 6), 0, "fragile"));
console.log(quote("Resistencia", "local", totalWeight()));
