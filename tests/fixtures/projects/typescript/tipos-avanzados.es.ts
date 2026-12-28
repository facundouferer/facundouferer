interface Registro {
  usuario: string;
  edad: number;
  acepta: boolean;
}

type Validadores<T> = {
  [K in keyof T as `valida${Capitalize<string & K>}`]: (valor: T[K]) => boolean;
};

type CamposDeTexto<T> = {
  [K in keyof T]: T[K] extends string ? K : never;
}[keyof T];

type Mensaje = `error-${keyof Registro}`;

const validadores: Validadores<Registro> = {
  validaUsuario: (v) => v.trim().length >= 3,
  validaEdad: (v) => v >= 13,
  validaAcepta: (v) => v,
};

const campoDeTexto: CamposDeTexto<Registro> = "usuario";

function revisar(r: Registro): Mensaje[] {
  const errores: Mensaje[] = [];
  if (!validadores.validaUsuario(r.usuario)) errores.push("error-usuario");
  if (!validadores.validaEdad(r.edad)) errores.push("error-edad");
  if (!validadores.validaAcepta(r.acepta)) errores.push("error-acepta");
  return errores;
}

const solicitudes: Registro[] = [
  { usuario: "marta", edad: 30, acepta: true },
  { usuario: "jo", edad: 15, acepta: true },
  { usuario: "leo", edad: 11, acepta: false },
];

for (const solicitud of solicitudes) {
  const errores = revisar(solicitud);
  const estado = errores.length === 0 ? "aceptada" : errores.join(", ");
  console.log(`${solicitud[campoDeTexto]}: ${estado}`);
}

console.log(`Validadores: ${Object.keys(validadores).join(" ")}`);
