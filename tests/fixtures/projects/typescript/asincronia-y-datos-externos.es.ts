interface Libro {
  titulo: string;
  precio: number;
}

type Resultado<T> = { ok: true; valor: T } | { ok: false; error: string };

const CATALOGO: Record<string, string> = {
  "978-1": '{"titulo":"Rayuela","precio":15000}',
  "978-2": '{"titulo":"Ficciones","precio":"consultar"}',
  "978-3": '{"titulo":"Sur","precio":9800}',
  "978-4": "<html>error</html>",
};

function pedir(isbn: string): Promise<string> {
  return new Promise((resolver, rechazar) => {
    const cuerpo = CATALOGO[isbn];
    setTimeout(() => (cuerpo === undefined ? rechazar(new Error("no encontrado")) : resolver(cuerpo)), 5);
  });
}

function esLibro(x: unknown): x is Libro {
  return (
    typeof x === "object" && x !== null &&
    "titulo" in x && typeof x.titulo === "string" &&
    "precio" in x && typeof x.precio === "number"
  );
}

async function buscar(isbn: string): Promise<Resultado<Libro>> {
  try {
    const dato: unknown = JSON.parse(await pedir(isbn));
    return esLibro(dato) ? { ok: true, valor: dato } : { ok: false, error: "datos inválidos" };
  } catch (error) {
    if (error instanceof SyntaxError) return { ok: false, error: "no es JSON" };
    return { ok: false, error: error instanceof Error ? error.message : "error desconocido" };
  }
}

const codigos = ["978-1", "978-2", "978-3", "978-4", "978-5"];
const respuestas = await Promise.all(codigos.map(async (isbn) => ({ isbn, r: await buscar(isbn) })));

let total = 0;
for (const { isbn, r } of respuestas) {
  if (r.ok) {
    total += r.valor.precio;
    console.log(`${isbn}: ${r.valor.titulo} $${r.valor.precio}`);
  } else {
    console.log(`${isbn}: ${r.error}`);
  }
}

console.log(`Total del pedido: $${total}`);
