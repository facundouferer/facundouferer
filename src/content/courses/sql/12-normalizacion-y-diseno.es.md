---
title: 'Normalización y diseño'
course: 'sql'
slug: 'normalizacion-y-diseno'
description: 'Detecta anomalías de datos repetidos y aplica la primera, segunda y tercera forma normal para diseñar tablas claras a partir de una planilla.'
order: 12
lang: 'es'
published: true
---

En [Funciones de ventana](/cursos/sql/funciones-de-ventana) sacaste más provecho a los datos. Pero la calidad de cualquier consulta depende de cómo están diseñadas las tablas. El problema de esta lección es una planilla de ventas con datos repetidos, que termina contradiciéndose. La **normalización** es el método para ordenarla.

## Objetivos

- Reconocer las anomalías de inserción, actualización y borrado.
- Aplicar 1FN, 2FN y 3FN.
- Pasar datos de una tabla plana a un diseño normalizado.
- Decidir cuándo desnormalizar.

## La tabla problemática

Así llegan muchos datos. Una fila por pedido, con los libros en una sola columna:

```text
pedido | cliente | ciudad   | libros
-------+---------+----------+-------------------------
     1 | Ana     | Córdoba  | Rayuela x1, Ficciones x2
     2 | Ana     | Córdoba  | Rayuela x1
     3 | Bruno   | Rosario  | Pedro Páramo x1
```

Sus problemas:

- **Actualización:** si Ana se muda, hay que cambiar varias filas; olvidar una deja dos ciudades.
- **Inserción:** no puedes registrar un libro que nadie compró.
- **Borrado:** al borrar el pedido 3 se pierde que Bruno existe.

## Primera forma normal (1FN)

Cada columna debe guardar **un solo valor** (atómico) y no debe haber grupos repetidos. Separamos los libros en filas, con una clave `(pedido, libro)`:

```sql
CREATE TABLE ventas_planas (
    pedido   INTEGER NOT NULL,
    libro    TEXT    NOT NULL,
    cantidad INTEGER NOT NULL,
    precio   INTEGER NOT NULL,
    cliente  TEXT    NOT NULL,
    ciudad   TEXT    NOT NULL,
    PRIMARY KEY (pedido, libro)
);
INSERT INTO ventas_planas VALUES
    (1, 'Rayuela', 1, 15000, 'Ana', 'Córdoba'),
    (1, 'Ficciones', 2, 11000, 'Ana', 'Córdoba'),
    (2, 'Rayuela', 1, 15000, 'Ana', 'Córdoba'),
    (3, 'Pedro Páramo', 1, 9500, 'Bruno', 'Rosario');
```

Aquí `precio` es el precio de catálogo del libro.

## Segunda forma normal (2FN)

Está en 1FN y ninguna columna que no sea clave depende de **solo una parte** de una clave compuesta. Con la clave `(pedido, libro)`:

- `cliente` y `ciudad` dependen solo de `pedido`;
- `precio` depende solo de `libro`;
- `cantidad` depende de ambos.

Cada dependencia parcial pide su propia tabla.

## Tercera forma normal (3FN)

Está en 2FN y ninguna columna no clave depende de otra columna no clave. En nuestros pedidos, `ciudad` depende del **cliente**, no del pedido. Los clientes van aparte.

Regla para recordar: cada dato depende de la clave, de toda la clave y de nada más que la clave.

## El diseño normalizado

```sql
CREATE TABLE clientes (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL UNIQUE,
    ciudad TEXT NOT NULL
);
CREATE TABLE libros (
    id     INTEGER PRIMARY KEY,
    titulo TEXT NOT NULL UNIQUE,
    precio INTEGER NOT NULL
);
CREATE TABLE pedidos (
    id         INTEGER PRIMARY KEY,
    cliente_id INTEGER NOT NULL REFERENCES clientes(id)
);
CREATE TABLE detalle (
    pedido_id       INTEGER NOT NULL REFERENCES pedidos(id),
    libro_id        INTEGER NOT NULL REFERENCES libros(id),
    cantidad        INTEGER NOT NULL CHECK (cantidad > 0),
    precio_unitario INTEGER NOT NULL,
    PRIMARY KEY (pedido_id, libro_id)
);
```

`INSERT ... SELECT` copia el resultado de una consulta a otra tabla, y así migramos sin escribir los datos de nuevo:

```sql
INSERT INTO clientes (nombre, ciudad) SELECT DISTINCT cliente, ciudad FROM ventas_planas;
INSERT INTO libros (titulo, precio) SELECT DISTINCT libro, precio FROM ventas_planas;
INSERT INTO pedidos (id, cliente_id)
    SELECT DISTINCT v.pedido, c.id
    FROM ventas_planas AS v
    JOIN clientes AS c ON c.nombre = v.cliente;
INSERT INTO detalle (pedido_id, libro_id, cantidad, precio_unitario)
    SELECT v.pedido, l.id, v.cantidad, v.precio
    FROM ventas_planas AS v
    JOIN libros AS l ON l.titulo = v.libro;
```

Se copian los nombres como claves de emparejamiento porque en este ejemplo no se repiten; en datos reales habría que limpiarlos primero.

Observa que `precio_unitario` se repite con `libros.precio` **a propósito**: es el precio cobrado en ese momento, un dato histórico distinto del precio actual. No es una redundancia.

Con `JOIN` reconstruyes la vista original:

```sql
SELECT p.id AS pedido, c.nombre AS cliente, l.titulo AS libro, d.cantidad
FROM detalle AS d
JOIN pedidos AS p ON p.id = d.pedido_id
JOIN clientes AS c ON c.id = p.cliente_id
JOIN libros AS l ON l.id = d.libro_id
ORDER BY pedido, libro;
```

Resultado:

```text
pedido  cliente     libro      cantidad
------  -------  ------------  --------
     1  Ana      Ficciones            2
     1  Ana      Rayuela              1
     2  Ana      Rayuela              1
     3  Bruno    Pedro Páramo         1
```

Ahora mudar a Ana es un solo cambio:

```sql
UPDATE clientes SET ciudad = 'Salta' WHERE nombre = 'Ana';
SELECT nombre, ciudad FROM clientes ORDER BY nombre;
```

Resultado:

```text
nombre  ciudad
------  -------
Ana     Salta
Bruno   Rosario
```

## Del problema al diseño

1. Identifica **entidades** (cliente, libro, pedido) y sus atributos.
2. Define las relaciones y su cardinalidad.
3. Elige claves y restricciones.
4. Revisa las formas normales.

**Desnormalizar** (guardar datos derivados o repetidos) puede acelerar lecturas, pero obliga a mantener la coherencia. Hazlo solo tras medir un problema real.

## Errores comunes

- **Listas separadas por comas** en una columna.
- **Columnas repetidas** como `libro1`, `libro2`, `libro3`.
- **Confundir un precio histórico con una redundancia.**
- **Desnormalizar de entrada**, sin mediciones.

## Resumen

- La repetición produce anomalías.
- 1FN: valores atómicos; 2FN: sin dependencias parciales; 3FN: sin dependencias entre no claves.
- `INSERT ... SELECT` migra datos.
- La redundancia deliberada requiere justificación.

## Ejercicios prácticos

### Ejercicio 1: detectar la violación

Una tabla `empleados(id, nombre, sucursal, telefono_sucursal)`: ¿qué forma normal viola y cómo la corriges?

<details><summary>Ver solución</summary>

Viola 3FN: `telefono_sucursal` depende de `sucursal`, no de la clave `id`. Se separa en `sucursales(nombre, telefono)` y `empleados` guarda una clave foránea.

```sql
CREATE TABLE sucursales (
    id       INTEGER PRIMARY KEY,
    nombre   TEXT NOT NULL,
    telefono TEXT NOT NULL
);
CREATE TABLE empleados (
    id          INTEGER PRIMARY KEY,
    nombre      TEXT NOT NULL,
    sucursal_id INTEGER NOT NULL REFERENCES sucursales(id)
);
```

</details>

### Ejercicio 2: total por pedido

Con el diseño normalizado, calcula el total de cada pedido usando el precio cobrado.

<details><summary>Ver solución</summary>

```sql
SELECT pedido_id, SUM(cantidad * precio_unitario) AS total
FROM detalle
GROUP BY pedido_id
ORDER BY pedido_id;
```

Resultado:

```text
pedido_id  total
---------  -----
        1  37000
        2  15000
        3   9500
```

</details>

### Ejercicio 3: cambiar un precio

Sube `Rayuela` a 17000 en `libros` y demuestra que el total del pedido 2 no cambia.

<details><summary>Ver solución</summary>

```sql
UPDATE libros SET precio = 17000 WHERE titulo = 'Rayuela';
SELECT SUM(cantidad * precio_unitario) AS total_pedido_2
FROM detalle
WHERE pedido_id = 2;
```

Resultado:

```text
total_pedido_2
--------------
         15000
```

El pedido conserva el precio con el que se vendió.

</details>
