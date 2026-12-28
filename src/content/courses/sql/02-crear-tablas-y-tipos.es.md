---
title: 'Crear tablas y tipos de datos'
course: 'sql'
slug: 'crear-tablas-y-tipos'
description: 'Define tablas con tipos, claves primarias y restricciones, entiende la afinidad de tipos de SQLite y usa tablas STRICT cuando quieras rigor.'
order: 2
lang: 'es'
published: true
---

En [Introducción a las bases de datos](/cursos/sql/introduccion-a-bases-de-datos) creaste una tabla mínima y le cargaste filas. El problema que quedó abierto es que nada impedía guardar datos absurdos: un libro sin título, dos libros con el mismo identificador o un precio negativo. Aquí verás cómo la definición de la tabla protege los datos.

## Objetivos

- Elegir un tipo para cada columna y entender la afinidad de tipos de SQLite.
- Declarar restricciones: `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `DEFAULT` y `CHECK`.
- Usar tablas `STRICT`.
- Borrar una tabla con `DROP TABLE`.

## Tipos de datos

SQLite guarda cada valor en una de cinco **clases de almacenamiento**: `NULL` (ausencia de dato), `INTEGER` (entero), `REAL` (decimal aproximado), `TEXT` (texto) y `BLOB` (bytes, por ejemplo una imagen).

No hay un tipo para fechas ni para verdadero/falso. Las fechas se suelen guardar como texto `'AAAA-MM-DD'`, que ordena igual que las fechas reales. Los booleanos se guardan como `0` y `1`.

PostgreSQL tiene tipos propios como `DATE`, `BOOLEAN`, `VARCHAR(n)` y `NUMERIC(10, 2)`. Para dinero usa `NUMERIC` en PostgreSQL; en SQLite, un entero en la unidad más pequeña (centavos, o pesos enteros como en nuestros ejemplos) evita los errores de redondeo de `REAL`.

## Afinidad de tipos

En casi todos los sistemas, el tipo declarado es obligatorio. En SQLite, por defecto, es una **preferencia** llamada afinidad: intenta convertir el valor, y si no puede, lo guarda igual.

```sql
CREATE TABLE prueba (
    cantidad INTEGER
);
INSERT INTO prueba (cantidad) VALUES (10);
INSERT INTO prueba (cantidad) VALUES ('25');
INSERT INTO prueba (cantidad) VALUES ('muchas');
SELECT * FROM prueba;
```

Resultado:

```text
cantidad
--------
      10
      25
muchas
```

El texto `'25'` se convirtió en el número 25, pero `'muchas'` quedó como texto dentro de una columna "entera". PostgreSQL habría rechazado esa fila.

## Tablas STRICT

Desde SQLite 3.37 puedes exigir los tipos agregando `STRICT` al final. Solo se permiten `INTEGER`, `REAL`, `TEXT`, `BLOB` y `ANY`:

```sql
CREATE TABLE prueba_estricta (
    cantidad INTEGER
) STRICT;
INSERT INTO prueba_estricta (cantidad) VALUES ('25');
SELECT * FROM prueba_estricta;
```

Resultado:

```text
cantidad
--------
      25
```

El texto `'25'` se puede convertir sin perder información, así que se acepta. La siguiente sentencia, en cambio, falla a propósito:

<!-- check: skip -->
```sql
INSERT INTO prueba_estricta (cantidad) VALUES ('muchas');
```

```text
Error: cannot store TEXT value in INTEGER column prueba_estricta.cantidad
```

## Restricciones

Las **restricciones** son reglas que el SGBD comprueba en cada cambio. Esta es la tabla de libros que usaremos como base:

```sql
CREATE TABLE libros (
    id          INTEGER PRIMARY KEY,
    titulo      TEXT    NOT NULL,
    isbn        TEXT    UNIQUE,
    precio      INTEGER NOT NULL CHECK (precio > 0),
    existencias INTEGER NOT NULL DEFAULT 0 CHECK (existencias >= 0)
);
INSERT INTO libros (titulo, isbn, precio) VALUES ('Rayuela', 'A-1', 15000);
INSERT INTO libros (titulo, precio, existencias) VALUES ('Ficciones', 11000, 4);
SELECT * FROM libros;
```

Resultado:

```text
id   titulo    isbn  precio  existencias
--  ---------  ----  ------  -----------
 1  Rayuela    A-1    15000            0
 2  Ficciones  NULL   11000            4
```

Observa lo que pasó sin que lo pidieras:

- `id` se numeró solo (1, 2). En SQLite, una columna `INTEGER PRIMARY KEY` toma automáticamente un número libre si no lo indicas.
- `existencias` usó su valor `DEFAULT` en la primera fila.
- `isbn` quedó `NULL` en la segunda. `UNIQUE` permite varios `NULL`, porque dos datos desconocidos no se consideran iguales.

Cada restricción hace lo siguiente:

| Restricción | Garantiza |
| --- | --- |
| `PRIMARY KEY` | identifica cada fila sin repetirse |
| `NOT NULL` | el dato es obligatorio |
| `UNIQUE` | no se repiten valores |
| `CHECK (condición)` | la condición debe cumplirse |
| `DEFAULT valor` | valor si no indicas ninguno |

En PostgreSQL, la numeración automática se declara como `id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY`, la forma del estándar SQL. En SQLite, `INTEGER PRIMARY KEY` basta.

Esta fila viola `CHECK` y por eso no se guarda:

<!-- check: skip -->
```sql
INSERT INTO libros (titulo, precio) VALUES ('Sin precio', -100);
```

```text
Error: CHECK constraint failed: precio > 0
```

## Borrar y volver a crear

`DROP TABLE` elimina la tabla **y todos sus datos**. `IF EXISTS` evita el error si no existe:

```sql
DROP TABLE IF EXISTS prueba;
DROP TABLE IF EXISTS prueba_estricta;
```

Si intentas crear una tabla que ya existe obtienes un error; con `CREATE TABLE IF NOT EXISTS` se omite en silencio, aunque la tabla existente tenga otra estructura.

## Errores comunes

- **Creer que `INTEGER` impide guardar texto.** Sin `STRICT`, SQLite lo permite.
- **Pensar que `UNIQUE` impide varios `NULL`.** No los impide; agrega `NOT NULL` si el dato es obligatorio.
- **Usar `REAL` para dinero.** Los decimales binarios acumulan errores; usa enteros en SQLite o `NUMERIC` en PostgreSQL.
- **Ejecutar `DROP TABLE` sin copia de seguridad.** No pide confirmación.

## Resumen

- Cada columna tiene un tipo, pero en SQLite es una afinidad salvo en tablas `STRICT`.
- Las restricciones hacen que la base rechace datos inválidos.
- `INTEGER PRIMARY KEY` numera solo en SQLite; PostgreSQL usa `GENERATED ALWAYS AS IDENTITY`.
- Las fechas se guardan como texto `AAAA-MM-DD`.

## Ejercicios prácticos

### Ejercicio 1: tabla de clientes

Crea `clientes` con `id` autonumérico, `nombre` obligatorio y `correo` único. Agrega a Ana y a Bruno (sin correo) y muéstralos.

<details><summary>Ver solución</summary>

```sql
CREATE TABLE clientes (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    correo TEXT UNIQUE
);
INSERT INTO clientes (nombre, correo) VALUES ('Ana Ruiz', 'ana@example.com');
INSERT INTO clientes (nombre) VALUES ('Bruno Díaz');
SELECT * FROM clientes;
```

Resultado:

```text
id    nombre        correo
--  ----------  ---------------
 1  Ana Ruiz    ana@example.com
 2  Bruno Díaz  NULL
```

</details>

### Ejercicio 2: valor por defecto y CHECK

Crea `ofertas` con `libro` obligatorio y `descuento` entero entre 0 y 100, con valor por defecto 10. Usa dos condiciones `CHECK`. Carga una oferta sin indicar descuento.

<details><summary>Ver solución</summary>

```sql
CREATE TABLE ofertas (
    libro     TEXT NOT NULL,
    descuento INTEGER NOT NULL DEFAULT 10
        CHECK (descuento >= 0)
        CHECK (descuento <= 100)
);
INSERT INTO ofertas (libro) VALUES ('Rayuela');
SELECT * FROM ofertas;
```

Resultado:

```text
 libro   descuento
-------  ---------
Rayuela         10
```

</details>

### Ejercicio 3: tabla estricta

Crea `resenas` como tabla `STRICT`, con `libro` (texto) y `estrellas` (entero de 1 a 5), y agrega una reseña de 5 estrellas.

<details><summary>Ver solución</summary>

```sql
CREATE TABLE resenas (
    libro     TEXT NOT NULL,
    estrellas INTEGER NOT NULL CHECK (estrellas >= 1) CHECK (estrellas <= 5)
) STRICT;
INSERT INTO resenas (libro, estrellas) VALUES ('Ficciones', 5);
SELECT * FROM resenas;
```

Resultado:

```text
  libro    estrellas
---------  ---------
Ficciones          5
```

</details>
