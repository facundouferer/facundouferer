---
title: 'Estrategias de Resolución de Problemas'
course: 'c'
slug: 'estrategias-de-resolucion-de-problemas'
description: 'Pasa de un enunciado a un algoritmo correcto: identifica datos, resultados y restricciones, divide el problema, escribe pseudocódigo, dibuja diagramas de flujo y haz la prueba de escritorio.'
order: 3
lang: 'es'
published: true
---

Frente a un enunciado nuevo, la dificultad casi nunca es C. Es otra: **¿por dónde empiezo?** Esta lección te da un método para responder esa pregunta siempre de la misma manera, con papel y lápiz, antes de abrir el editor.

El método tiene seis pasos y lo vas a usar en todo el curso:

1. **Problema:** entender qué se pide.
2. **Estrategia:** decidir cómo encararlo.
3. **Pseudocódigo:** escribir el algoritmo sin preocuparte por la sintaxis.
4. **Prueba de escritorio:** ejecutarlo a mano para comprobar que funciona.
5. **C:** traducirlo.
6. **Costo:** preguntarte cuánto trabajo hace.

## Objetivos

- Leer un enunciado y separar datos, resultados y restricciones.
- Dividir un problema en subproblemas más simples.
- Escribir pseudocódigo con una notación clara y siempre igual.
- Leer y dibujar diagramas de flujo.
- Hacer la prueba de escritorio de un algoritmo con decisiones y repeticiones.
- Elegir casos de prueba que descubran errores.

**Requisitos previos:** lección 2 (*Secuencia de Acciones*: algoritmo, entrada, proceso y salida, estado y tabla de traza).

En esta lección los algoritmos se escriben en pseudocódigo. Solo un ejemplo llega a C, con lo que ya conoces: variables enteras, asignaciones y `printf`. Las decisiones y las repeticiones en C llegan en el módulo 2, y entonces solo tendrás que traducir.

## Paso 1: entender el problema

Un enunciado mezcla información útil con relato. El primer trabajo es separar tres cosas:

- **Datos:** lo que se conoce al empezar. ¿Qué son? ¿Cuántos son? ¿En qué unidad están?
- **Resultados:** lo que hay que obtener y cómo hay que mostrarlo.
- **Restricciones:** las reglas que los datos y la solución tienen que cumplir.

Tomemos este enunciado:

> Un comercio hace un descuento del 10 % a las compras de $10 000 o más. Dado el total de una compra, en pesos enteros, informar cuánto debe pagar el cliente.

| Parte | Contenido |
| --- | --- |
| Datos | `total`: el total de la compra, en pesos |
| Resultados | `a_pagar`: lo que paga el cliente, en pesos |
| Restricciones | `total` es entero y no es negativo; el descuento es del 10 %; se aplica desde $10 000 **inclusive** |

Fíjate en la palabra "inclusive". El enunciado dice "de $10 000 **o más**", así que una compra de exactamente $10 000 tiene descuento. Los errores más comunes están en esos bordes.

### Preguntas para hacerle a un enunciado

- ¿Entiendo todas las palabras? ¿Podría explicárselo a otra persona?
- ¿Qué dato falta? ¿Hay alguno que sobra?
- ¿Puedo resolver **un caso concreto a mano**? Si la compra es de $12 000, el descuento es $1200 y se pagan $10 800.
- ¿Qué pasa en los extremos: con cero, con uno, con el valor justo del límite?

Si no puedes resolver un caso a mano, todavía no puedes escribir el algoritmo. Resolverlo te muestra los pasos.

## Paso 2: elegir una estrategia

Una **estrategia** es una manera de encarar el problema. Estas cuatro alcanzan para la mayoría de los ejercicios:

| Estrategia | Pregunta que te haces |
| --- | --- |
| **Dividir en subproblemas** | ¿Qué partes más pequeñas puedo resolver por separado? |
| **Partir de un caso concreto** | ¿Qué hice, paso a paso, cuando lo resolví con números? |
| **Resolver antes una versión más simple** | ¿Cómo sería con un solo dato? ¿Y sin la condición difícil? |
| **Buscar un problema parecido** | ¿Ya resolví algo con la misma forma? |

La más importante es la primera. Se la conoce como **divide y vencerás** y es la base del refinamiento sucesivo que viste en la lección anterior: cada subproblema se vuelve a dividir hasta que resolverlo es evidente.

El problema del descuento se divide en tres:

1. obtener el total
2. calcular el descuento que corresponde
3. restar y mostrar

Solo el segundo tiene algo de dificultad, y ahora está aislado.

## Paso 3: escribir pseudocódigo

El **pseudocódigo** describe un algoritmo con palabras y una estructura fija, sin las reglas de un lenguaje de programación. No hay un único pseudocódigo oficial: cada libro y cada cátedra usa el suyo. Lo importante es que sea **claro** y que uses **siempre el mismo**. En este curso usamos estas convenciones:

| Acción | Se escribe |
| --- | --- |
| Leer un dato | `leer total` |
| Mostrar un resultado | `mostrar a_pagar` |
| Guardar un valor | `descuento ← 0` |
| Decidir | `si condición` … `si no` … |
| Repetir mientras se cumpla algo | `mientras condición` … |
| Repetir sobre un rango | `para i desde 1 hasta n` … |

Dos reglas más:

- La flecha `←` se lee "toma el valor de". No es una igualdad: `suma ← suma + 1` significa "calcula `suma + 1` y guarda el resultado en `suma`".
- La **sangría** indica qué acciones están dentro de una decisión o de una repetición. Lo que vuelve al margen anterior ya está fuera.

El descuento queda así:

```text
leer total
si total >= 10000
    descuento ← total / 10
si no
    descuento ← 0
a_pagar ← total - descuento
mostrar a_pagar
```

`a_pagar ← total - descuento` no tiene sangría: se ejecuta siempre, haya o no descuento.

## Diagramas de flujo

Un **diagrama de flujo** muestra el mismo algoritmo como un dibujo. Cada forma tiene un significado:

| Forma | Significado |
| --- | --- |
| Óvalo | inicio o fin |
| Paralelogramo | entrada o salida de datos |
| Rectángulo | una acción, por ejemplo una asignación |
| Rombo | una decisión, con una salida por "sí" y otra por "no" |
| Flecha | qué se ejecuta a continuación |

El algoritmo del descuento:

<svg viewBox="0 0 560 540" role="img" aria-label="Diagrama de flujo del descuento: se lee el total; si es 10000 o más, el descuento es la décima parte; si no, es 0; después se resta y se muestra lo que hay que pagar" style="display: block; width: 100%; max-width: 560px; height: auto; margin: var(--space-6) auto; font-family: var(--font-body);">
  <rect x="220" y="5" width="120" height="38" rx="19" fill="var(--color-surface)" stroke="var(--color-text)" stroke-width="2.5"/>
  <text x="280" y="29" text-anchor="middle" fill="var(--color-text)" font-size="15">Inicio</text>
  <path d="M280 43 V72 M274 64 L280 72 L286 64" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M199 74 H389 L361 116 H171 Z" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="280" y="100" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">leer total</text>
  <path d="M280 116 V144 M274 136 L280 144 L286 136" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M280 146 L395 188 L280 230 L165 188 Z" fill="var(--color-surface)" stroke="var(--color-accent-2)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="280" y="193" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">¿total &gt;= 10000?</text>
  <path d="M165 188 H120 V262 M114 254 L120 262 L126 254" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M395 188 H440 V262 M434 254 L440 262 L446 254" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="142" y="178" text-anchor="middle" fill="var(--color-text)" font-size="14">no</text>
  <text x="418" y="178" text-anchor="middle" fill="var(--color-text)" font-size="14">sí</text>
  <rect x="25" y="264" width="190" height="42" rx="10" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5"/>
  <text x="120" y="290.0" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">descuento ← 0</text>
  <rect x="330" y="264" width="220" height="42" rx="10" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5"/>
  <text x="440" y="290.0" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">descuento ← total / 10</text>
  <path d="M120 306 V336 H440 V306" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M280 336 V360 M274 352 L280 360 L286 352" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="145" y="362" width="270" height="42" rx="10" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5"/>
  <text x="280" y="388.0" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">a_pagar ← total - descuento</text>
  <path d="M280 404 V428 M274 420 L280 428 L286 420" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M199 430 H389 L361 472 H171 Z" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="280" y="456" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">mostrar a_pagar</text>
  <path d="M280 472 V496 M274 488 L280 496 L286 488" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="220" y="496" width="120" height="38" rx="19" fill="var(--color-surface)" stroke="var(--color-text)" stroke-width="2.5"/>
  <text x="280" y="520" text-anchor="middle" fill="var(--color-text)" font-size="15">Fin</text>
</svg>

Las dos ramas se separan en el rombo y **vuelven a unirse** antes de mostrar el resultado. Es la misma idea que expresa la sangría en el pseudocódigo.

¿Cuál conviene? El diagrama ayuda a **ver** los caminos cuando el algoritmo es corto. El pseudocódigo ocupa menos, se corrige más rápido y se parece más al programa final. Por eso el resto del curso usa pseudocódigo.

## Paso 4: la prueba de escritorio

La **prueba de escritorio** consiste en ejecutar el algoritmo a mano, haciendo de cuenta que eres la computadora, y anotar los valores de las variables. Es la tabla de traza de la lección anterior, usada para **buscar errores**.

La regla de oro: haz lo que el algoritmo **dice**, no lo que querías que dijera.

Para el descuento elegimos los casos con cuidado. Un caso cualquiera no alcanza:

| `total` | ¿`total >= 10000`? | `descuento` | `a_pagar` | Por qué se prueba |
| --- | --- | --- | --- | --- |
| 12000 | sí | 1200 | 10800 | un caso con descuento |
| 8000 | no | 0 | 8000 | un caso sin descuento |
| 10000 | sí | 1000 | 9000 | justo en el límite |
| 9999 | no | 0 | 9999 | justo antes del límite |
| 0 | no | 0 | 0 | el valor más chico posible |

Si hubiéramos escrito `total > 10000`, los dos primeros casos darían bien igual. Solo el tercero descubre el error. Elige siempre:

- al menos un caso por **cada camino** del algoritmo
- los **bordes**: el valor del límite y el que está al lado
- los **extremos**: cero, uno, vacío

## Un algoritmo que repite

> Leer los precios de los productos de una compra. El final se indica con un precio 0, que no es un producto. Informar cuántos productos se compraron y el total.

**Datos:** una cantidad desconocida de precios enteros positivos y un 0 al final. **Resultados:** la cantidad y el total. **Restricciones:** el 0 no se cuenta.

**Caso a mano.** Con 1200, 800, 500 y 0, ¿qué haces? Llevas dos cuentas: cuántos van y cuánto suman. Con cada precio actualizas las dos. Eso ya es la estrategia.

```text
cantidad ← 0
suma ← 0
leer precio
mientras precio ≠ 0
    cantidad ← cantidad + 1
    suma ← suma + precio
    leer precio
mostrar cantidad, suma
```

En el diagrama, repetir es una flecha que **vuelve** a la decisión:

<svg viewBox="0 0 600 530" role="img" aria-label="Diagrama de flujo de la suma de precios: mientras el precio leído no sea 0 se cuenta, se suma y se lee el siguiente; una flecha vuelve a la decisión; cuando es 0 se muestran los resultados" style="display: block; width: 100%; max-width: 600px; height: auto; margin: var(--space-6) auto; font-family: var(--font-body);">
  <rect x="140" y="5" width="120" height="38" rx="19" fill="var(--color-surface)" stroke="var(--color-text)" stroke-width="2.5"/>
  <text x="200" y="29" text-anchor="middle" fill="var(--color-text)" font-size="15">Inicio</text>
  <path d="M200 43 V66 M194 58 L200 66 L206 58" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="85" y="67" width="230" height="62" rx="10" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5"/>
  <text x="200" y="92.5" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">cantidad ← 0</text>
  <text x="200" y="113.5" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">suma ← 0</text>
  <path d="M200 129 V152 M194 144 L200 152 L206 144" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M119 154 H309 L281 196 H91 Z" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="200" y="180" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">leer precio</text>
  <path d="M200 196 V226 M194 218 L200 226 L206 218" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M200 228 L315 270 L200 312 L85 270 Z" fill="var(--color-surface)" stroke="var(--color-accent-2)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="200" y="275" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">¿precio ≠ 0?</text>
  <text x="212" y="332" text-anchor="start" fill="var(--color-text)" font-size="14">sí</text>
  <path d="M200 312 V342 M194 334 L200 342 L206 334" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="75" y="343" width="250" height="62" rx="10" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5"/>
  <text x="200" y="368.5" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">cantidad ← cantidad + 1</text>
  <text x="200" y="389.5" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">suma ← suma + precio</text>
  <path d="M200 405 V428 M194 420 L200 428 L206 420" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M119 430 H309 L281 472 H91 Z" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="200" y="456" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">leer precio</text>
  <path d="M200 472 V500 H34 V211 H196 M188 205 L196 211 L188 217" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="330" y="260" text-anchor="middle" fill="var(--color-text)" font-size="14">no</text>
  <path d="M315 270 H480 V320 M474 312 L480 320 L486 312" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M414 322 H574 L546 364 H386 Z" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="480" y="348" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">mostrar todo</text>
  <path d="M480 364 V398 M474 390 L480 398 L486 390" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="420" y="398" width="120" height="38" rx="19" fill="var(--color-surface)" stroke="var(--color-text)" stroke-width="2.5"/>
  <text x="480" y="422" text-anchor="middle" fill="var(--color-text)" font-size="15">Fin</text>
</svg>

La prueba de escritorio lleva una fila por cada vez que se evalúa la condición:

| `precio` | ¿`precio ≠ 0`? | `cantidad` | `suma` |
| --- | --- | --- | --- |
| 1200 | sí | 1 | 1200 |
| 800 | sí | 2 | 2000 |
| 500 | sí | 3 | 2500 |
| 0 | no | 3 | 2500 |

Muestra 3 productos y un total de 2500. ¿Y si no se compró nada? La primera lectura es 0, la condición es falsa de entrada y se muestran 0 y 0. También funciona.

Observa que se lee **una vez antes** de repetir y **otra vez al final** de cada repetición. Si olvidas la segunda lectura, `precio` nunca cambia y el algoritmo no termina. La prueba de escritorio lo muestra enseguida: la segunda fila sería igual a la primera.

## Paso 5: traducir a C

> Un corredor tardó 7384 segundos. Mostrar el tiempo en horas, minutos y segundos.

**Dato:** una cantidad de segundos. **Resultados:** horas, minutos y segundos. **Restricciones:** los minutos y los segundos son menores que 60.

**Estrategia.** Dividimos en subproblemas: primero cuántas horas completas entran; con lo que **sobra**, cuántos minutos completos; lo que sobra al final son los segundos.

```text
total ← 7384
horas ← total / 3600
resto ← total - horas * 3600
minutos ← resto / 60
segundos ← resto - minutos * 60
mostrar horas, minutos, segundos
```

Aquí `/` es la división entera: cuántas veces entra completo un número en otro, sin decimales. En C, dividir dos `int` hace exactamente eso.

| Paso | `horas` | `resto` | `minutos` | `segundos` |
| --- | --- | --- | --- | --- |
| `horas ← 7384 / 3600` | 2 | ? | ? | ? |
| `resto ← 7384 - 2 * 3600` | 2 | 184 | ? | ? |
| `minutos ← 184 / 60` | 2 | 184 | 3 | ? |
| `segundos ← 184 - 3 * 60` | 2 | 184 | 3 | 4 |

Se puede comprobar: 2 × 3600 + 3 × 60 + 4 = 7384. Recién ahora escribimos C, y es una traducción línea por línea:

```c
#include <stdio.h>

int main(void) {
    int total = 7384;
    int horas = total / 3600;
    int resto = total - horas * 3600;
    int minutos = resto / 60;
    int segundos = resto - minutos * 60;

    printf("%d h %d min %d s\n", horas, minutos, segundos);
    return 0;
}
```

Salida:

```text
2 h 3 min 4 s
```

## Paso 6: el costo

Dos algoritmos correctos pueden hacer cantidades de trabajo muy distintas. Por ahora alcanza con una pregunta: **si hay más datos, ¿hay más pasos?**

- El descuento y la conversión de segundos hacen siempre la misma cantidad de pasos, sin importar el valor.
- La suma de precios repite sus acciones una vez por producto: con el doble de productos, el doble de trabajo.

Más adelante, con las búsquedas y los ordenamientos, le pondremos nombre y notación a esta idea.

## Errores comunes

- **Empezar por el código.** Si el algoritmo no está claro en papel, en C tampoco lo estará.
- **Probar un solo caso, el fácil.** Los errores viven en los bordes: el límite, el cero, el conjunto vacío.
- **Leer la intención y no el algoritmo** en la prueba de escritorio. Ejecuta lo que está escrito.
- **Olvidar el valor inicial** de un contador o de una suma. Antes de repetir tienen que valer 0.
- **Olvidar leer el dato siguiente** dentro de una repetición. No termina nunca.
- **Usar `←` como igualdad.** Es una acción que cambia el estado, no una afirmación.

## Resumen

- Un enunciado se analiza separando **datos**, **resultados** y **restricciones**.
- Resolver un caso concreto a mano muestra los pasos del algoritmo.
- **Dividir** el problema en subproblemas es la estrategia principal.
- El **pseudocódigo** usa `leer`, `mostrar`, `←`, `si`, `mientras` y la sangría para expresar la estructura.
- Un **diagrama de flujo** muestra el mismo algoritmo con óvalos, paralelogramos, rectángulos, rombos y flechas.
- La **prueba de escritorio** ejecuta el algoritmo a mano; hay que cubrir cada camino, los bordes y los extremos.
- Traducir a C es el quinto paso, no el primero.

## Ejercicios prácticos

### Ejercicio 1: analizar un enunciado

> Un estacionamiento cobra $900 por hora. Las fracciones se cobran como hora completa. Dados los minutos que estuvo un auto, informar cuánto debe pagar.

Identifica datos, resultados y restricciones. Después calcula a mano cuánto pagan 60, 61 y 150 minutos.

<details><summary>Ver solución</summary>

- **Datos:** los minutos, un entero positivo.
- **Resultados:** el importe en pesos.
- **Restricciones:** $900 por hora; toda fracción cuenta como una hora completa.

| Minutos | Horas que se cobran | Importe |
| --- | --- | --- |
| 60 | 1 | 900 |
| 61 | 2 | 1800 |
| 150 | 3 | 2700 |

El caso de 60 y el de 61 son los importantes: están a los dos lados del borde.

</details>

### Ejercicio 2: el mayor de dos números

Escribe el pseudocódigo que lee dos números enteros y muestra el mayor. Haz la prueba de escritorio con (3, 8), (8, 3) y (5, 5).

<details><summary>Ver solución</summary>

```text
leer a
leer b
si a >= b
    mayor ← a
si no
    mayor ← b
mostrar mayor
```

| `a` | `b` | ¿`a >= b`? | `mayor` |
| --- | --- | --- | --- |
| 3 | 8 | no | 8 |
| 8 | 3 | sí | 8 |
| 5 | 5 | sí | 5 |

Con números iguales, cualquiera de los dos es el mayor: el resultado es correcto por las dos ramas.

</details>

### Ejercicio 3: encontrar el error

Este algoritmo debería contar cuántas notas aprobadas (6 o más) hay antes de un -1. Haz la prueba de escritorio con 7, 6, 4 y -1, y corrige lo que encuentres.

```text
aprobadas ← 0
leer nota
mientras nota ≠ -1
    si nota > 6
        aprobadas ← aprobadas + 1
        leer nota
mostrar aprobadas
```

<details><summary>Ver solución</summary>

| `nota` | ¿`nota ≠ -1`? | ¿`nota > 6`? | `aprobadas` |
| --- | --- | --- | --- |
| 7 | sí | sí | 1 |
| 6 | sí | no | 1 |
| 6 | sí | no | 1 |

Hay dos errores:

1. `nota > 6` no cuenta el 6. Tiene que ser `nota >= 6`.
2. `leer nota` está dentro del `si`. Con una nota que no aprueba no se lee la siguiente y el algoritmo **no termina**.

```text
aprobadas ← 0
leer nota
mientras nota ≠ -1
    si nota >= 6
        aprobadas ← aprobadas + 1
    leer nota
mostrar aprobadas
```

Ahora muestra 2. La sangría de una sola línea cambió por completo el algoritmo.

</details>

### Ejercicio 4: del problema a C

Un cajero entrega un importe usando la menor cantidad posible de billetes de $1000, $500 y $100. El importe es múltiplo de 100. Resuelve $3800 siguiendo los pasos del método y escribe el programa en C.

<details><summary>Ver solución</summary>

**Dato:** el importe. **Resultados:** cuántos billetes de cada valor. **Restricciones:** múltiplo de 100; la menor cantidad de billetes.

**Estrategia:** dividir en subproblemas, empezando por el billete más grande, y seguir con lo que sobra.

```text
resto ← importe
de_1000 ← resto / 1000
resto ← resto - de_1000 * 1000
de_500 ← resto / 500
resto ← resto - de_500 * 500
de_100 ← resto / 100
mostrar de_1000, de_500, de_100
```

Prueba de escritorio con 3800: `de_1000 = 3`, `resto = 800`, `de_500 = 1`, `resto = 300`, `de_100 = 3`.

```c
#include <stdio.h>

int main(void) {
    int importe = 3800;
    int resto = importe;

    int de_1000 = resto / 1000;
    resto = resto - de_1000 * 1000;

    int de_500 = resto / 500;
    resto = resto - de_500 * 500;

    int de_100 = resto / 100;

    printf("1000: %d, 500: %d, 100: %d\n", de_1000, de_500, de_100);
    return 0;
}
```

Salida: `1000: 3, 500: 1, 100: 3`.

</details>

### Ejercicio 5: elegir los casos de prueba

Un algoritmo informa el precio de una entrada: gratis para menores de 6 años, $2000 desde los 6 hasta los 12 inclusive y $4000 para el resto. ¿Con qué edades lo probarías y qué debería dar cada una?

<details><summary>Ver solución</summary>

Hay tres caminos y dos bordes, y cada borde se prueba de los dos lados:

| Edad | Precio esperado | Qué prueba |
| --- | --- | --- |
| 0 | 0 | el extremo inferior |
| 5 | 0 | último valor gratis |
| 6 | 2000 | primer valor con precio reducido |
| 12 | 2000 | último valor con precio reducido |
| 13 | 4000 | primer valor con precio completo |
| 40 | 4000 | un caso común |

</details>
