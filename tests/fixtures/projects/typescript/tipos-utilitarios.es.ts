interface Contacto {
  id: number;
  nombre: string;
  telefono: string;
  grupo: "familia" | "trabajo";
}

type NuevoContacto = Omit<Contacto, "id">;
type Cambios = Partial<NuevoContacto>;
type Resumen = Pick<Contacto, "nombre" | "telefono">;

const titulos = {
  familia: "Familia",
  trabajo: "Trabajo",
} satisfies Record<Contacto["grupo"], string>;

function crear(datos: NuevoContacto, id: number): Contacto {
  return { id, ...datos };
}

function editar(contacto: Contacto, cambios: Cambios): Contacto {
  return { ...contacto, ...cambios };
}

function resumir({ nombre, telefono }: Contacto): Resumen {
  return { nombre, telefono };
}

const agenda: Contacto[] = [
  crear({ nombre: "Ana", telefono: "555-0101", grupo: "familia" }, 1),
  crear({ nombre: "Beto", telefono: "555-0202", grupo: "trabajo" }, 2),
  crear({ nombre: "Carla", telefono: "555-0303", grupo: "trabajo" }, 3),
];

const actualizada = agenda.map((c) => (c.id === 2 ? editar(c, { telefono: "555-0999" }) : c));
const cuenta: Record<Contacto["grupo"], number> = { familia: 0, trabajo: 0 };

for (const contacto of actualizada) {
  cuenta[contacto.grupo] += 1;
  console.log(resumir(contacto));
}

console.log(`${titulos.familia}: ${cuenta.familia}`);
console.log(`${titulos.trabajo}: ${cuenta.trabajo}`);
