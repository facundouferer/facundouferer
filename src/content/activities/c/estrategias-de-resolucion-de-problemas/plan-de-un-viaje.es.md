---
course: 'c'
lesson: 'estrategias-de-resolucion-de-problemas'
slug: 'plan-de-un-viaje'
title: 'Plan de un viaje: del enunciado al programa'
description: 'Resuelve un problema completo con el método de la lección: análisis, división en subproblemas, pseudocódigo, prueba de escritorio y, al final, un programa secuencial en C.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Separar datos, resultados y restricciones de un enunciado.'
  - 'Dividir un problema en subproblemas y escribir el pseudocódigo antes que el programa.'
  - 'Comprobar el algoritmo con una prueba de escritorio y traducirlo a C línea por línea.'
requirements:
  - 'Entregas un archivo analisis.txt con los datos, los resultados, las restricciones, el pseudocódigo y la tabla de la prueba de escritorio.'
  - 'La prueba de escritorio cubre dos casos: el del enunciado (870 km) y uno en el que no sobran minutos (600 km).'
  - 'El programa declara los datos al principio (distancia, velocidad, km por litro y precio del litro) y calcula todo lo demás a partir de ellos.'
  - 'Cada resultado intermedio se guarda en una variable con un nombre claro; ningún resultado se escribe a mano dentro de printf.'
  - 'Con los datos del enunciado, la salida coincide exactamente con la de ejemplo.'
  - 'Al cambiar la distancia a 600, el programa muestra 6 h 40 min, 50 litros y $75000.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic viaje.c -o viaje.'
exampleOutput: |
  === Plan de viaje ===
  Distancia: 870 km
  Tiempo: 9 h 40 min
  Combustible: 73 litros
  Costo: $109500
extensionChallenges:
  - 'Agrega la hora de salida (por ejemplo, las 7:30) y muestra la hora de llegada. Piensa qué pasa si los minutos suman 60 o más.'
  - 'Dibuja el diagrama de flujo de una versión que avise si el viaje dura más de 8 horas. No hace falta programarla todavía.'
deliveryTips:
  - 'Calcula el tiempo total en minutos con distancia * 60 / velocidad. Si primero divides la distancia por la velocidad, pierdes la parte que sobra.'
  - 'Para redondear hacia arriba una división de enteros positivos, suma el divisor menos 1 antes de dividir: (distancia + km_por_litro - 1) / km_por_litro.'
  - 'Si el programa y la prueba de escritorio no coinciden, revisa los dos: el error puede estar en cualquiera.'
---

## Contexto

En este proyecto, el programa es lo último y lo más corto. El trabajo está antes: entender el problema y diseñar la solución en papel. Si esa parte está bien hecha, escribir el C lleva pocos minutos.

## Consigna

> Una familia viaja 870 km en auto a una velocidad promedio de 90 km/h. El auto recorre 12 km por litro y el litro de combustible cuesta $1500. Informar cuánto dura el viaje, en horas y minutos, cuántos litros enteros hay que cargar y cuánto cuestan. Los litros se redondean hacia arriba, para que el combustible alcance.

1. **Analiza el enunciado.** En `analisis.txt`, escribe los datos con su unidad, los resultados y las restricciones.

2. **Divide el problema.** Por ejemplo: el tiempo, los litros y el costo. ¿Cuál necesita el resultado de otro?

3. **Escribe el pseudocódigo** con la notación de la lección (`←`, `mostrar`). Usa `/` como división entera.

4. **Haz la prueba de escritorio** con 870 km y con 600 km, con una columna por variable. En los 870 km, comprueba a mano que 580 minutos son 9 horas y 40 minutos.

5. **Traduce a C** en `viaje.c`:

   ```c
   #include <stdio.h>

   int main(void) {
       int distancia = 870;       /* km */
       int velocidad = 90;        /* km por hora */
       int km_por_litro = 12;
       int precio_litro = 1500;   /* pesos */

       /* tiempo: total en minutos, después horas y minutos */
       /* litros, redondeados hacia arriba */
       /* costo */

       printf("=== Plan de viaje ===\n");
       /* muestra los resultados */
       return 0;
   }
   ```

6. Compila sin advertencias, ejecuta y compara con tu tabla:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic viaje.c -o viaje
   ./viaje
   ```

7. Cambia la distancia a 600, vuelve a compilar y compara con el segundo caso de la tabla.

## Criterios de evaluación

- [ ] El análisis separa datos, resultados y restricciones, con sus unidades.
- [ ] El pseudocódigo es claro, usa siempre la misma notación y coincide con el programa.
- [ ] La prueba de escritorio cubre los dos casos y muestra los valores intermedios.
- [ ] La salida con 870 km coincide exactamente con el ejemplo.
- [ ] Con 600 km se obtiene lo que predice la tabla.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
