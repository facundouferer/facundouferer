interface Alquilable {
  alquilar(horas: number): number;
  describir(): string;
}

abstract class Vehiculo implements Alquilable {
  readonly codigo: string;
  private recaudado = 0;
  static alquileres = 0;

  constructor(codigo: string) {
    this.codigo = codigo;
  }

  abstract precioPorHora(): number;

  alquilar(horas: number): number {
    const costo = horas * this.precioPorHora();
    this.recaudado += costo;
    Vehiculo.alquileres++;
    return costo;
  }

  describir(): string {
    return `${this.codigo}: $${this.recaudado} recaudados`;
  }
}

class Bicicleta extends Vehiculo {
  override precioPorHora(): number {
    return 800;
  }
}

class Monopatin extends Vehiculo {
  override precioPorHora(): number {
    return 1200;
  }

  override describir(): string {
    return `${super.describir()} (eléctrico)`;
  }
}

const bici = new Bicicleta("B-01");
const mono = new Monopatin("M-07");

console.log(`Alquiler ${bici.codigo}: $${bici.alquilar(3)}`);
console.log(`Alquiler ${mono.codigo}: $${mono.alquilar(2)}`);
console.log(`Alquiler ${bici.codigo}: $${bici.alquilar(1)}`);

const flota: Alquilable[] = [bici, mono];
for (const vehiculo of flota) {
  console.log(vehiculo.describir());
}

console.log(`Alquileres del día: ${Vehiculo.alquileres}`);
