---
course: 'sql'
lesson: 'funciones-y-expresiones'
slug: 'etiquetas-de-envio'
title: 'Etiquetas de envío'
description: 'Informe que arma códigos, clasifica paquetes por peso y calcula fechas de entrega.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Construir textos con funciones y concatenación.'
  - 'Clasificar con CASE y reemplazar NULL con COALESCE.'
  - 'Calcular con fechas.'
requirements:
  - 'Primera consulta, por `id`: `codigo` (`ENV-` seguido del `id`), `cliente` sin espacios en los extremos y `destino` (las tres primeras letras de la ciudad en mayúsculas).'
  - 'Segunda consulta, por `id`: `id`, `kilos` (gramos divididos por 1000 con decimales), `tamanio` (`chico` si pesa menos de 1000 gramos, `mediano` si pesa menos de 3000, `grande` en otro caso) y `descuento` (0 si no hay).'
  - 'Tercera consulta, por `id`: `id`, `entrega` (5 días después del despacho), `mes` (dos cifras del mes de despacho) y `dias_al_cierre` (días enteros desde el despacho hasta el 2025-05-01).'
exampleOutput: |
  $ sqlite3 < envios.sql
  codigo   cliente    destino
  ------  ----------  -------
  ENV-1   Ana Ruiz    ROS
  ENV-2   Bruno Sosa  SAL
  ENV-3   Carla Díaz  MEN
  ENV-4   Dario Luna  ROS
  id  kilos  tamanio  descuento
  --  -----  -------  ---------
   1   0.75  chico            0
   2    2.4  mediano         10
   3    5.2  grande           0
   4    1.5  mediano         25
  id   entrega    mes  dias_al_cierre
  --  ----------  ---  --------------
   1  2025-03-15  03               52
   2  2025-04-02  03               34
   3  2025-04-07  04               29
   4  2025-04-20  04               16
extensionChallenges:
  - 'Agrega una columna que diga `con descuento` o `sin descuento`.'
deliveryTips:
  - 'Para obtener decimales, uno de los operandos de la división debe ser decimal.'
  - '`julianday` devuelve un número con decimales; `CAST` lo deja entero.'
---

## Contexto

Una tienda despacha paquetes y necesita generar las etiquetas y un resumen sin modificar los datos originales.

## Consigna

1. Escribe `envios.sql` partiendo de estos datos y agrega las tres consultas:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE envios (
       id        INTEGER PRIMARY KEY,
       cliente   TEXT    NOT NULL,
       ciudad    TEXT    NOT NULL,
       gramos    INTEGER NOT NULL,
       descuento INTEGER,
       despacho  TEXT    NOT NULL
   );
   INSERT INTO envios (cliente, ciudad, gramos, descuento, despacho) VALUES
       ('  Ana Ruiz ', 'rosario', 750, NULL, '2025-03-10'),
       ('Bruno Sosa', 'salta', 2400, 10, '2025-03-28'),
       ('Carla Díaz', 'mendoza', 5200, NULL, '2025-04-02'),
       ('Dario Luna', 'rosario', 1500, 25, '2025-04-15');

   -- 1. etiquetas

   -- 2. tamaño y descuento

   -- 3. fechas
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < envios.sql
   ```

## Criterios de evaluación

- [ ] Las tres salidas coinciden con la de ejemplo.
- [ ] No se usa UPDATE: todo se calcula en el SELECT.
- [ ] Las columnas se llaman como pide la consigna.
