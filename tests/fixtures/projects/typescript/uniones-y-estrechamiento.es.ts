type Turno =
  | { estado: "en espera"; mascota: string; ficha: string | number }
  | { estado: "atendido"; mascota: string; ficha: string | number; costo: number }
  | { estado: "cancelado"; mascota: string; ficha: string | number; motivo: string };

function codigo(ficha: string | number): string {
  return typeof ficha === "string" ? ficha.toUpperCase() : ficha.toFixed(0).padStart(4, "0");
}

function detalle(turno: Turno): string {
  switch (turno.estado) {
    case "en espera":
      return "en espera";
    case "atendido":
      return `atendido, $${turno.costo}`;
    case "cancelado":
      return `cancelado: ${turno.motivo}`;
  }
}

const turnos: Turno[] = [
  { estado: "atendido", mascota: "Luna", ficha: 7, costo: 9000 },
  { estado: "en espera", mascota: "Rocco", ficha: "ab12" },
  { estado: "cancelado", mascota: "Mishi", ficha: 153, motivo: "no asistió" },
  { estado: "atendido", mascota: "Toby", ficha: "cd7", costo: 12500 },
];

let recaudado = 0;
for (const turno of turnos) {
  console.log(`[${codigo(turno.ficha)}] ${turno.mascota} - ${detalle(turno)}`);
  if (turno.estado === "atendido") {
    recaudado += turno.costo;
  }
}

console.log(`Recaudado: $${recaudado}`);
