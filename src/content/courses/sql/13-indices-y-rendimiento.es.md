---
title: 'Índices y rendimiento'
course: 'sql'
slug: 'indices-y-rendimiento'
description: 'Entiende cómo un índice acelera las consultas, léelo con EXPLAIN QUERY PLAN y evita los errores que impiden usarlo o que encarecen las escrituras.'
order: 13
lang: 'es'
published: true
---

En [Normalización y diseño](/cursos/sql/normalizacion-y-diseno) ordenaste las tablas. Con pocas filas todo responde al instante, pero con millones una consulta puede tardar segundos. El problema de esta lección es encontrar filas **sin revisar toda la tabla**.

## Objetivos

- Explicar qué es un índice y cuánto cuesta.
- Leer un plan de ejecución con `EXPLAIN QUERY PLAN`.
- Crear índices simples, compuestos, parciales y sobre expresiones.
- Reconocer cuándo un índice no se usa.

## Datos de la lección

Generamos 5000 pedidos con una CTE recursiva:

```sql
CREATE TABLE pedidos (
    id         INTEGER PRIMARY KEY,
    cliente_id INTEGER NOT NULL,
    fecha      TEXT    NOT NULL,
    estado     TEXT    NOT NULL,
    total      INTEGER NOT NULL
);
INSERT INTO pedidos (id, cliente_id, fecha, estado, total)
WITH RECURSIVE n(i) AS (
    SELECT 1
    UNION ALL
    SELECT i + 1 FROM n WHERE i < 5000
)
SELECT i,
       i % 500 + 1,
       date('2025-01-01', '+' || (i % 365) || ' days'),
       CASE WHEN i % 20 = 0 THEN 'pendiente' ELSE 'enviado' END,
       1000 + (i % 97) * 100
FROM n;
SELECT COUNT(*) AS pedidos FROM pedidos;
```

Resultado:

```text
pedidos
-------
   5000
```

## Leer el plan

`EXPLAIN QUERY PLAN` no ejecuta la consulta: muestra cómo piensa resolverla SQLite. El texto exacto varía entre versiones, así que fíjate en las palabras clave:

```sql
EXPLAIN QUERY PLAN
SELECT * FROM pedidos WHERE cliente_id = 42;
```

Resultado:

```text
QUERY PLAN
`--SCAN pedidos
```

`SCAN` significa que se recorre la tabla completa. PostgreSQL usa `EXPLAIN` y `EXPLAIN ANALYZE` (este último sí ejecuta la consulta), y muestra `Seq Scan` o `Index Scan`.

## Crear un índice

Un **índice** es una estructura ordenada (normalmente un árbol B) con los valores de una o más columnas y la referencia a cada fila, como el índice de un libro:

```sql
CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);
EXPLAIN QUERY PLAN
SELECT * FROM pedidos WHERE cliente_id = 42;
```

Resultado:

```text
QUERY PLAN
`--SEARCH pedidos USING INDEX idx_pedidos_cliente (cliente_id=?)
```

Ahora dice `SEARCH ... USING INDEX`: salta directo a las filas. La clave primaria ya tiene su índice (en SQLite, `INTEGER PRIMARY KEY` es la propia tabla) y las columnas `UNIQUE` también. Las claves foráneas **no** se indexan solas, y conviene indexarlas.

## Índices compuestos y de cobertura

Un índice sobre varias columnas está ordenado primero por la primera. Sirve para filtrar por `cliente_id`, o por `cliente_id` y `fecha`, pero no solo por `fecha` (la regla del **prefijo izquierdo**):

```sql
CREATE INDEX idx_pedidos_cliente_fecha ON pedidos (cliente_id, fecha);
EXPLAIN QUERY PLAN
SELECT fecha FROM pedidos
WHERE cliente_id = 42 AND fecha >= '2025-06-01'
ORDER BY fecha;
```

Resultado:

```text
QUERY PLAN
`--SEARCH pedidos USING COVERING INDEX idx_pedidos_cliente_fecha (cliente_id=? AND fecha>?)
```

`COVERING INDEX` indica que todo lo necesario está en el índice y no hace falta leer la tabla. El índice ya está ordenado, así que tampoco hay que ordenar. Como el compuesto empieza por `cliente_id`, el índice simple es redundante y puedes quitarlo:

```sql
DROP INDEX idx_pedidos_cliente;
```

## Parciales y sobre expresiones

Un índice **parcial** solo incluye algunas filas y es más pequeño:

```sql
CREATE INDEX idx_pendientes ON pedidos (fecha) WHERE estado = 'pendiente';
EXPLAIN QUERY PLAN
SELECT id, fecha FROM pedidos WHERE estado = 'pendiente' ORDER BY fecha;
```

Resultado:

```text
QUERY PLAN
`--SCAN pedidos USING COVERING INDEX idx_pendientes
```

Aquí `SCAN` recorre el índice parcial, que ya solo contiene los pendientes y está ordenado, no la tabla completa.

Una función aplicada a la columna impide usar un índice común. En vez de `strftime('%Y-%m', fecha) = '2025-03'`, escribe un rango:

```sql
CREATE INDEX idx_pedidos_fecha ON pedidos (fecha);
EXPLAIN QUERY PLAN
SELECT * FROM pedidos
WHERE fecha >= '2025-03-01' AND fecha < '2025-04-01';
```

Resultado:

```text
QUERY PLAN
`--SEARCH pedidos USING INDEX idx_pedidos_fecha (fecha>? AND fecha<?)
```

También puedes indexar la expresión misma: `CREATE INDEX ... ON pedidos (strftime('%Y-%m', fecha))`; la consulta debe escribirla igual. En SQLite, `LIKE 'abc%'` usa un índice solo en condiciones concretas, por ejemplo una columna declarada `COLLATE NOCASE`.

## El costo de los índices

Cada `INSERT`, `UPDATE` o `DELETE` también actualiza los índices, y ocupan espacio. Además, si la condición selecciona una gran parte de la tabla, recorrerla puede ser más barato. Indexa según tus consultas reales y mide. El comando `ANALYZE` recoge estadísticas para que el planificador elija mejor.

## Errores comunes

- **Indexar todo**: escrituras lentas sin beneficio.
- **Ordenar mal las columnas** de un índice compuesto.
- **Aplicar funciones** a la columna filtrada.
- **Suponer que se usa** sin revisar el plan.
- **Empezar un patrón con comodín** (`LIKE '%ana'`): no puede usar el índice.

## Resumen

- Un índice evita recorrer toda la tabla.
- `EXPLAIN QUERY PLAN` distingue `SCAN` de `SEARCH`.
- Importa el orden de las columnas de un índice compuesto.
- Los índices parciales y de expresiones atacan casos concretos y todos cuestan en escrituras.

## Ejercicios prácticos

### Ejercicio 1: buscar por total

Muestra el plan de `SELECT * FROM pedidos WHERE total = 1500`, crea un índice para `total` y vuelve a mostrarlo.

<details><summary>Ver solución</summary>

```sql
EXPLAIN QUERY PLAN SELECT * FROM pedidos WHERE total = 1500;
CREATE INDEX idx_pedidos_total ON pedidos (total);
EXPLAIN QUERY PLAN SELECT * FROM pedidos WHERE total = 1500;
```

Resultado:

```text
QUERY PLAN
`--SCAN pedidos
QUERY PLAN
`--SEARCH pedidos USING INDEX idx_pedidos_total (total=?)
```

</details>

### Ejercicio 2: prefijo izquierdo

¿Usa `idx_pedidos_cliente_fecha` una consulta que filtra solo por `estado`? Compruébalo.

<details><summary>Ver solución</summary>

```sql
EXPLAIN QUERY PLAN SELECT * FROM pedidos WHERE estado = 'enviado';
```

Resultado:

```text
QUERY PLAN
`--SCAN pedidos
```

No: `estado` no forma parte del prefijo, y además la mayoría de las filas están enviadas.

</details>

### Ejercicio 3: contar por cliente

Muestra el plan para contar los pedidos del cliente 7 e identifica si es de cobertura.

<details><summary>Ver solución</summary>

```sql
EXPLAIN QUERY PLAN SELECT COUNT(*) FROM pedidos WHERE cliente_id = 7;
```

Resultado:

```text
QUERY PLAN
`--SEARCH pedidos USING COVERING INDEX idx_pedidos_cliente_fecha (cliente_id=?)
```

Sí, para contar alcanza con el índice.

</details>
