---
course: 'c'
lesson: 'actualizacion-de-archivos-maestros'
slug: 'cierre-diario-del-banco'
title: 'Cierre diario del banco'
description: 'Escribe un programa que aplica las novedades del día sobre el maestro de cuentas, informa los rechazos con su motivo y reemplaza el archivo de forma segura.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 120
objectives:
  - 'Actualizar un archivo maestro con altas, bajas, depósitos y extracciones.'
  - 'Informar cada novedad inválida con su motivo sin detener el proceso.'
  - 'Reemplazar un archivo conservando un respaldo.'
requirements:
  - 'cuentas.dat guarda registros de tamaño fijo con número de cuenta y saldo, ordenados por número. novedades.dat guarda número, tipo e importe, con el mismo orden. El programa crea los dos.'
  - 'Los tipos son A (alta con saldo inicial), B (baja), D (depósito) y E (extracción).'
  - 'Una cuenta puede tener varias novedades y se aplican en orden.'
  - 'Rechaza con un motivo: alta duplicada, cuenta inexistente, saldo insuficiente y baja con saldo distinto de 0.'
  - 'Escribe un maestro nuevo y reemplaza el viejo solo si no hubo errores de lectura, escritura o cierre. El anterior queda en cuentas.bak.'
  - 'Al final muestra las cuentas y verifica que la cantidad sea la inicial más las altas menos las bajas.'
  - 'Con los datos de ejemplo, la salida coincide exactamente.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic banco.c -o banco.'
exampleOutput: |
  Rechazada: 100 E 900 (saldo insuficiente)
  Rechazada: 200 B 0 (la cuenta tiene saldo)
  Rechazada: 250 D 50 (cuenta inexistente)
  Rechazada: 400 A 10 (alta duplicada)
  Cuentas
  100: 700
  150: 80
  200: 1200
  400: 90
  Altas: 1, bajas: 1
  Control de cantidad: correcto
extensionChallenges:
  - 'Guarda los rechazos en un archivo de texto.'
  - 'Agrega la novedad T (transferencia): conviértela en una extracción y un depósito antes de ordenar las novedades.'
  - 'Si cuentas.dat no existe, empieza con un maestro vacío.'
deliveryTips:
  - 'Escribe primero la función que aplica una novedad y pruébala sin archivos.'
  - 'La variable existe resume la situación de la cuenta después de cada novedad.'
  - 'Comprueba el valor de cada rename: si el segundo falla, hay que restaurar el original.'
---

## Contexto

Durante el día, un banco anota los movimientos en un archivo de novedades. A la noche, un proceso los aplica todos juntos. Nadie puede perder dinero porque el programa se interrumpa, y nadie puede extraer más de lo que tiene.

## Consigna

1. **Analiza el problema.** Completa una tabla con cada tipo de novedad, su condición, su efecto y el motivo del rechazo.

2. **Haz la prueba de escritorio** con los datos del ejemplo antes de programar.

3. Escribe `banco.c` a partir de este esqueleto:

   ```c
   #include <limits.h>
   #include <stdio.h>
   #include <stdlib.h>

   enum { CLAVE_ALTA = INT_MAX };

   struct cuenta {
       int numero;
       int saldo;
   };

   struct novedad {
       int numero;
       char tipo;      // 'A', 'B', 'D' o 'E'
       int importe;
   };

   void aplicar(const struct novedad *v, struct cuenta *actual, bool *existe);
   bool actualizar(FILE *maestro, FILE *novedades, FILE *nuevo);
   bool reemplazar(const char *ruta, const char *ruta_nueva, const char *respaldo);

   int main(void) {
       struct cuenta cuentas[] = {{100, 500}, {200, 1200}, {300, 0}, {400, 90}};
       struct novedad novedades[] = {
           {100, 'D', 200}, {100, 'E', 900}, {150, 'A', 100}, {150, 'E', 20},
           {200, 'B', 0}, {250, 'D', 50}, {300, 'B', 0}, {400, 'A', 10},
       };
       // crea los archivos, actualiza, reemplaza y muestra el resultado
       return EXIT_SUCCESS;
   }
   ```

4. Compila sin advertencias:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic banco.c -o banco
   ```

5. Prueba también sin novedades y con una cuenta que tenga un alta, un movimiento y una baja el mismo día.

## Criterios de evaluación

- [ ] Todas las novedades de una cuenta se aplican antes de escribirla.
- [ ] Una novedad rechazada no cambia el saldo y no detiene el proceso.
- [ ] El maestro nuevo queda ordenado y sin repetidos.
- [ ] El maestro original no se toca hasta que el nuevo está completo y cerrado sin errores.
- [ ] El respaldo contiene los datos anteriores.
- [ ] La salida con los datos de ejemplo coincide exactamente.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
