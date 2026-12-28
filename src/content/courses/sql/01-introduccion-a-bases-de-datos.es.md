---
title: 'Introducción a las bases de datos'
course: 'sql'
slug: 'introduccion-a-bases-de-datos'
description: 'Qué es una base de datos relacional, qué papel cumple SQL y cómo escribir tus primeras sentencias con SQLite sin configurar ningún servidor.'
order: 1
lang: 'es'
published: true
---

Este es el comienzo del curso, así que no hay lección anterior: partimos de cero. El problema a resolver es muy común: una librería necesita guardar sus libros y clientes, encontrarlos rápido y no perder ni duplicar datos. Una hoja de cálculo o un archivo de texto sirven al principio, pero se vuelven frágiles cuando los datos crecen, se relacionan entre sí o varias personas los usan a la vez.

## Objetivos

- Explicar qué son una base de datos, un sistema gestor, una tabla, una fila y una columna.
- Saber qué es SQL y cómo se diferencia de un programa que lo ejecuta.
- Abrir SQLite y configurar cómo muestra los resultados.
- Crear una tabla pequeña, agregarle datos y leerlos.

## Bases de datos y sistemas gestores

Una **base de datos** es un conjunto organizado de datos relacionados. El programa que la guarda, la protege y responde consultas es el **sistema gestor de bases de datos** (SGBD). PostgreSQL, MySQL, SQL Server, Oracle y SQLite son ejemplos.

En las bases de datos **relacionales** la información se organiza en **tablas**:

- Una **tabla** describe un tipo de cosa: libros, clientes, pedidos.
- Cada **columna** es un dato de esa cosa, con un nombre: título, precio.
- Cada **fila** es un caso concreto: un libro en particular.

```text
libros
id | titulo      | precio
---+-------------+-------
 1 | Rayuela     |  15000
 2 | Ficciones   |  11000
```

## SQL: el lenguaje

**SQL** (*Structured Query Language*) es el lenguaje con el que le pides cosas a una base de datos relacional. Es **declarativo**: describes *qué* quieres y el SGBD decide *cómo* conseguirlo.

SQL tiene un estándar internacional, pero cada sistema tiene su propio **dialecto**, con extensiones y omisiones. En este curso usamos **SQLite**, que guarda la base completa en un solo archivo y no necesita servidor. Cuando PostgreSQL se comporta distinto, lo aclaramos.

## Preparar SQLite

SQLite viene instalado en macOS y en muchas distribuciones de Linux; en Windows puedes descargar las herramientas desde su sitio oficial. Desde una terminal, este comando abre (o crea) un archivo de base de datos:

```bash
sqlite3 libreria.db
```

Dentro del programa, las líneas que empiezan con punto son **órdenes de la herramienta**, no SQL, y no llevan punto y coma. Con estas tres obtienes el mismo formato de resultados que verás en el curso:

```text
.headers on
.mode column
.nullvalue NULL
```

`.headers on` muestra los nombres de las columnas, `.mode column` las alinea y `.nullvalue NULL` escribe `NULL` donde falta un dato. La alineación exacta puede variar según la versión: las recientes alinean los números a la derecha. Para salir usa `.quit`.

## Tu primera tabla

Cada sentencia SQL termina con punto y coma. Primero creamos una tabla llamada `libros` con tres columnas, indicando el tipo de cada una:

```sql
CREATE TABLE libros (
    id     INTEGER,
    titulo TEXT,
    precio INTEGER
);
```

No se imprime nada: en SQLite el silencio significa que todo salió bien. `INTEGER` es un número entero y `TEXT` es texto. En las próximas lecciones veremos los tipos con detalle.

Ahora agregamos tres filas. El texto va entre **comillas simples**; los números, sin comillas:

```sql
INSERT INTO libros (id, titulo, precio) VALUES (1, 'Rayuela', 15000);
INSERT INTO libros (id, titulo, precio) VALUES (2, 'Ficciones', 11000);
INSERT INTO libros (id, titulo, precio) VALUES (3, 'Pedro Páramo', 9500);
```

Para leer los datos usamos `SELECT`. El asterisco significa "todas las columnas":

```sql
SELECT * FROM libros;
```

Resultado:

```text
id     titulo     precio
--  ------------  ------
 1  Rayuela        15000
 2  Ficciones      11000
 3  Pedro Páramo    9500
```

También puedes pedir solo algunas columnas, en el orden que quieras:

```sql
SELECT titulo, precio FROM libros;
```

Resultado:

```text
   titulo     precio
------------  ------
Rayuela        15000
Ficciones      11000
Pedro Páramo    9500
```

El resultado de una consulta es otra tabla: tiene columnas y filas, aunque no se guarde en ningún lado.

## Orden de las filas y mayúsculas

Una tabla no tiene un orden garantizado. Aquí las filas salen en el orden en que las cargaste, pero eso no es una promesa. Más adelante usarás `ORDER BY` para pedir un orden concreto.

Las palabras clave (`SELECT`, `FROM`) no distinguen mayúsculas de minúsculas. Escribirlas en mayúsculas es una convención que ayuda a leer. Los saltos de línea tampoco importan: la sentencia termina en el `;`.

Para anotar tus sentencias usa comentarios con dos guiones:

```sql
-- Esto es un comentario: SQLite lo ignora
SELECT titulo FROM libros;
```

Resultado:

```text
   titulo
------------
Rayuela
Ficciones
Pedro Páramo
```

## Errores comunes

- **Olvidar el punto y coma.** La herramienta muestra `...>` y espera que termines la sentencia. Escribe `;` y presiona Enter.
- **Usar comillas dobles para texto.** En SQL estándar las comillas dobles delimitan **nombres** (de tablas o columnas). El texto va entre comillas simples.
- **Escribir un punto y coma después de `.headers on`.** Las órdenes con punto no son SQL.
- **Cerrar sin darse cuenta de en qué archivo estás.** Si escribes `sqlite3` sin nombre de archivo, la base vive en memoria y desaparece al salir.

## Resumen

- Una base de datos relacional guarda datos en tablas de filas y columnas.
- SQL es el lenguaje; el SGBD es el programa que lo ejecuta.
- SQLite usa un archivo y no requiere servidor.
- `CREATE TABLE` define la tabla, `INSERT` agrega filas y `SELECT` las lee.

## Ejercicios prácticos

### Ejercicio 1: elegir columnas

Muestra solo el precio y el título de los libros, en ese orden.

<details><summary>Ver solución</summary>

```sql
SELECT precio, titulo FROM libros;
```

Resultado:

```text
precio     titulo
------  ------------
 15000  Rayuela
 11000  Ficciones
  9500  Pedro Páramo
```

</details>

### Ejercicio 2: agregar un libro

Agrega `Bestiario`, con `id` 4 y precio 8000, y muestra toda la tabla.

<details><summary>Ver solución</summary>

```sql
INSERT INTO libros (id, titulo, precio) VALUES (4, 'Bestiario', 8000);
SELECT * FROM libros;
```

Resultado:

```text
id     titulo     precio
--  ------------  ------
 1  Rayuela        15000
 2  Ficciones      11000
 3  Pedro Páramo    9500
 4  Bestiario       8000
```

</details>

### Ejercicio 3: una tabla de clientes

Crea una tabla `clientes` con las columnas `id` (entero) y `nombre` (texto). Agrega a `Ana Ruiz` y `Bruno Díaz` y léelos.

<details><summary>Ver solución</summary>

```sql
CREATE TABLE clientes (
    id     INTEGER,
    nombre TEXT
);
INSERT INTO clientes (id, nombre) VALUES (1, 'Ana Ruiz');
INSERT INTO clientes (id, nombre) VALUES (2, 'Bruno Díaz');
SELECT * FROM clientes;
```

Resultado:

```text
id    nombre
--  ----------
 1  Ana Ruiz
 2  Bruno Díaz
```

</details>
