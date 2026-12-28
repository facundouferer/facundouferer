interface Book {
  title: string;
  price: number;
}

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const CATALOG: Record<string, string> = {
  "978-1": '{"title":"Hopscotch","price":15000}',
  "978-2": '{"title":"Ficciones","price":"ask us"}',
  "978-3": '{"title":"South","price":9800}',
  "978-4": "<html>error</html>",
};

function request(isbn: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const body = CATALOG[isbn];
    setTimeout(() => (body === undefined ? reject(new Error("not found")) : resolve(body)), 5);
  });
}

function isBook(x: unknown): x is Book {
  return (
    typeof x === "object" && x !== null &&
    "title" in x && typeof x.title === "string" &&
    "price" in x && typeof x.price === "number"
  );
}

async function lookUp(isbn: string): Promise<Result<Book>> {
  try {
    const data: unknown = JSON.parse(await request(isbn));
    return isBook(data) ? { ok: true, value: data } : { ok: false, error: "invalid data" };
  } catch (error) {
    if (error instanceof SyntaxError) return { ok: false, error: "not JSON" };
    return { ok: false, error: error instanceof Error ? error.message : "unknown error" };
  }
}

const codes = ["978-1", "978-2", "978-3", "978-4", "978-5"];
const responses = await Promise.all(codes.map(async (isbn) => ({ isbn, r: await lookUp(isbn) })));

let total = 0;
for (const { isbn, r } of responses) {
  if (r.ok) {
    total += r.value.price;
    console.log(`${isbn}: ${r.value.title} $${r.value.price}`);
  } else {
    console.log(`${isbn}: ${r.error}`);
  }
}

console.log(`Order total: $${total}`);
