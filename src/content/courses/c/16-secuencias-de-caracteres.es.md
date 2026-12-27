---
title: 'Secuencias de Caracteres'
course: 'c'
slug: 'secuencias-de-caracteres'
description: 'Procesa un texto carácter por carácter con getchar: detecta el final, cuenta según condiciones, reconoce palabras con una bandera y arma números a partir de sus dígitos.'
order: 16
lang: 'es'
published: true
---

Un texto puede ser muy largo, pero para procesarlo no hace falta guardarlo. Alcanza con mirarlo **de a un carácter por vez**, como si pasara por una ventanita, y recordar solo lo necesario. Con esa idea se cuentan palabras, se buscan patrones y se revisan datos.

Es también uno de los mejores entrenamientos en algoritmia: obliga a pensar qué información del pasado hace falta para decidir en el presente.

## Objetivos

- Recorrer una secuencia de caracteres con `getchar` hasta su final.
- Contar caracteres que cumplen una condición.
- Usar una **bandera** para saber si estás dentro o fuera de una palabra.
- Procesar un texto palabra por palabra.
- Recordar el carácter anterior y armar números a partir de sus dígitos.
- Probar un algoritmo con los casos que suelen fallar.

**Requisitos previos:** `estrategias-de-resolucion-de-problemas` (pseudocódigo y prueba de escritorio), `entrada-y-salida` (`getchar` y `EOF`), `sentencia-while`, `sentencia-switch-y-bloques-de-codigo` y `programacion-esquematica-y-sentencias-anidadas`.

## Qué es una secuencia

Una **secuencia** es una serie de elementos con un orden, que se recorre del primero al último. Tiene tres características:

- solo se ve **un elemento por vez**: el actual
- se avanza **siempre hacia adelante**; lo que ya pasó no se puede volver a leer
- tiene un **final** que hay que poder reconocer

En una línea de texto escrita en el teclado, los elementos son los caracteres y el final es el salto de línea, `'\n'`. Cuando la entrada se termina antes (por ejemplo, al leer un archivo redirigido), `getchar` devuelve `EOF`.

```text
 e   l       s   o   l  \n
         ^
         actual
```

> En algunos apuntes de Algoritmos, leer el elemento siguiente se llama **avanzar** (AVZ) y el final se llama **fin de secuencia** (FDS). Es la misma idea.

### Por qué la variable es `int`

`getchar` devuelve un `int`, no un `char`. Tiene que poder devolver cualquier carácter **y además** `EOF`, un valor negativo que no es ningún carácter. Si guardas el resultado en un `char`, según la plataforma el programa puede confundir un carácter con `EOF` o no reconocer nunca el final.

## El esquema de recorrido

Todos los algoritmos de esta lección tienen la misma forma:

```text
leer c
mientras c no sea el final
    tratar c
    leer c
```

Es el esquema de lectura con centinela que ya conoces: se lee una vez antes del ciclo y otra al final de cada vuelta. La condición se evalúa **antes** de tratar el carácter, así que el final nunca se procesa como si fuera un dato.

El programa más simple cuenta los caracteres de una línea:

```c
#include <stdio.h>

int main(void) {
    int cantidad = 0;

    printf("Texto: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        cantidad++;
        c = getchar();
    }

    printf("Caracteres: %d\n", cantidad);
    return 0;
}
```

Con `el sol` muestra `Caracteres: 6`: el espacio también es un carácter. Con una línea vacía muestra `0`, porque la condición es falsa desde el principio.

En la lección `entrada-y-salida` viste una forma más corta, con la lectura dentro de la condición: `while ((c = getchar()) != '\n' && c != EOF)`. Hace lo mismo. Aquí usamos la forma larga porque muestra mejor el esquema.

> **Atención:** en UTF-8, una letra con tilde o una `ñ` ocupa **dos** caracteres de C. Para probar los programas de esta lección, escribe textos sin tildes.

## Contar según una condición

**Problema:** contar cuántas vocales y cuántos dígitos hay en una línea.

**Estrategia:** el mismo recorrido; lo único que cambia es "tratar `c`", que ahora clasifica el carácter.

```c
#include <stdio.h>

int main(void) {
    int vocales = 0;
    int digitos = 0;

    printf("Texto: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c >= '0' && c <= '9') {
            digitos++;
        } else {
            switch (c) {
                case 'a': case 'e': case 'i': case 'o': case 'u':
                case 'A': case 'E': case 'I': case 'O': case 'U':
                    vocales++;
                    break;
                default:
                    break;
            }
        }
        c = getchar();
    }

    printf("Vocales: %d, dígitos: %d\n", vocales, digitos);
    return 0;
}
```

Con `Aula 12 del piso 3` muestra `Vocales: 6, dígitos: 3`.

El estándar garantiza que los caracteres de `'0'` a `'9'` son consecutivos, y por eso `c >= '0' && c <= '9'` siempre es correcto. No garantiza lo mismo para las letras. La biblioteca `<ctype.h>`, que verás en la lección `biblioteca-estandar-y-errores`, trae funciones para clasificar caracteres.

## Contar palabras con una bandera

**Problema:** contar las palabras de una línea. Una **palabra** es un grupo de caracteres seguidos sin espacios.

La primera idea suele ser contar los espacios y sumar 1. La prueba de escritorio la descarta rápido:

| Texto | Espacios + 1 | Palabras |
| --- | --- | --- |
| `el sol` | 2 | 2 |
| `el   sol` | 4 | 2 |
| ` el sol ` | 4 | 2 |
| (vacío) | 1 | 0 |

**Estrategia:** no contar espacios, sino **comienzos de palabra**. Una palabra comienza cuando el carácter actual no es un espacio y **antes estábamos fuera** de una palabra. Hay que recordar una sola cosa del pasado: si estamos dentro o fuera. Esa variable lógica se llama **bandera**.

```text
palabras ← 0
en_palabra ← falso
leer c
mientras c no sea el final
    si c es un espacio
        en_palabra ← falso
    si no
        si no en_palabra
            palabras ← palabras + 1
            en_palabra ← verdadero
    leer c
mostrar palabras
```

Prueba de escritorio con `el  sol`, que tiene dos espacios:

| `c` | ¿espacio? | `en_palabra` antes | `palabras` | `en_palabra` después |
| --- | --- | --- | --- | --- |
| `e` | no | falso | 1 | verdadero |
| `l` | no | verdadero | 1 | verdadero |
| espacio | sí | verdadero | 1 | falso |
| espacio | sí | falso | 1 | falso |
| `s` | no | falso | 2 | verdadero |
| `o` | no | verdadero | 2 | verdadero |
| `l` | no | verdadero | 2 | verdadero |

El segundo espacio no cambia nada: ya estábamos fuera. Y solo `e` y `s`, los comienzos, suman.

```c
#include <stdio.h>

int main(void) {
    int palabras = 0;
    bool en_palabra = false;

    printf("Texto: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c == ' ' || c == '\t') {
            en_palabra = false;
        } else if (!en_palabra) {
            palabras++;
            en_palabra = true;
        }
        c = getchar();
    }

    printf("Palabras: %d\n", palabras);
    return 0;
}
```

> **C moderno (C23):** `bool`, `true` y `false` son palabras clave. **C básico:** en C99 y C17, este programa necesita `#include <stdbool.h>`.

## Procesar palabra por palabra

Cuando hay que hacer algo con cada palabra **completa**, como medirla, conviene otra estrategia: dividir el recorrido en dos subproblemas que se alternan.

```text
leer c
mientras c no sea el final
    saltar los espacios
    si c no es el final
        tratar una palabra entera
```

"Saltar los espacios" y "tratar una palabra" son dos ciclos internos. Los dos avanzan sobre la **misma** secuencia: cada uno empieza donde terminó el otro.

**Problema:** informar el largo de la palabra más larga.

```c
#include <stdio.h>

int main(void) {
    int mayor = 0;

    printf("Texto: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        while (c == ' ') {
            c = getchar();
        }

        int largo = 0;
        while (c != ' ' && c != '\n' && c != EOF) {
            largo++;
            c = getchar();
        }

        if (largo > mayor) {
            mayor = largo;
        }
    }

    printf("La palabra más larga tiene %d letras\n", mayor);
    return 0;
}
```

Con `hoy programamos en C` muestra `La palabra más larga tiene 11 letras`.

Tres detalles para revisar con cuidado:

- El ciclo de la palabra pregunta **también por el final**. Si la línea no termina en espacio, la última palabra se corta con `'\n'`. Sin esa condición, el ciclo seguiría de largo.
- `largo` se declara **dentro** del ciclo externo: vuelve a 0 con cada palabra.
- Si la línea termina en espacios, la última vuelta deja `largo` en 0. Para el máximo no molesta, pero si estuvieras contando palabras tendrías que comprobar `largo > 0`.

Aunque hay ciclos anidados, cada carácter se lee **una sola vez**. El trabajo es proporcional al largo del texto, no a su cuadrado.

## Recordar el carácter anterior

Algunas preguntas solo se pueden responder un paso más tarde. ¿Cuántas palabras **terminan** en `s`? Al ver la `s` todavía no sabes si la palabra terminó. Lo sabes al ver el carácter siguiente.

**Estrategia:** guardar el carácter anterior.

```c
#include <stdio.h>

int main(void) {
    int terminan_en_s = 0;
    int anterior = ' ';

    printf("Texto: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c == ' ' && anterior == 's') {
            terminan_en_s++;
        }
        anterior = c;
        c = getchar();
    }
    if (anterior == 's') {
        terminan_en_s++;
    }

    printf("Terminan en s: %d\n", terminan_en_s);
    return 0;
}
```

Con `las casas son altas` muestra `Terminan en s: 3`.

El `if` después del ciclo trata la **última palabra**, que no tiene un espacio detrás. Olvidar el último grupo es el error clásico en este tipo de problemas, y volverá a aparecer cuando trabajes con datos agrupados. La variable `anterior` empieza en `' '`, como si hubiera un espacio antes del texto: así una línea vacía no suma nada.

## Armar un número a partir de sus dígitos

El carácter `'7'` no es el número 7: es un código. Como los dígitos son consecutivos, `c - '0'` da su valor: `'7' - '0'` es `7`.

Para armar un número de varias cifras, cada dígito nuevo empuja a los anteriores una posición a la izquierda, es decir, los multiplica por 10:

| `c` | `numero * 10 + (c - '0')` | `numero` |
| --- | --- | --- |
| `4` | 0 × 10 + 4 | 4 |
| `0` | 4 × 10 + 0 | 40 |
| `7` | 40 × 10 + 7 | 407 |

**Problema:** sumar todos los números que aparecen en una línea.

```c
#include <stdio.h>

int main(void) {
    int suma = 0;

    printf("Texto: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c >= '0' && c <= '9') {
            int numero = 0;
            while (c >= '0' && c <= '9') {
                numero = numero * 10 + (c - '0');
                c = getchar();
            }
            suma = suma + numero;
        } else {
            c = getchar();
        }
    }

    printf("Suma: %d\n", suma);
    return 0;
}
```

Con `2 kilos a 350 y 10 bolsas` muestra `Suma: 362`.

Observa el `else`: el ciclo interno ya dejó en `c` el primer carácter que no es un dígito. Si después se leyera otro sin condición, ese carácter se perdería. Con números muy grandes, `numero` podría desbordar el rango de `int`; un programa real tendría que controlarlo.

## Elegir los casos de prueba

Los algoritmos sobre secuencias fallan casi siempre en los mismos lugares. Prueba cada programa con:

| Caso | Ejemplo |
| --- | --- |
| secuencia vacía | solo Enter |
| un solo elemento | `a` |
| espacios al principio | `  hola` |
| espacios al final | `hola  ` |
| varios espacios seguidos | `hola   mundo` |
| solo espacios | `    ` |

## El costo

Todos los programas de la lección leen cada carácter una vez y guardan unas pocas variables. Con un texto diez veces más largo tardan diez veces más, pero usan **la misma memoria**. Por eso esta técnica sirve incluso para textos que no entrarían en la memoria.

Tiene un límite: como no se puede volver atrás, no sirve para problemas que necesitan el texto completo, por ejemplo mostrarlo al revés. Para eso hay que guardarlo, y lo harás con arreglos y cadenas en el módulo 4.

## Errores comunes

- **Guardar `getchar()` en un `char`.** Usa `int`, para distinguir `EOF`.
- **Olvidar `EOF` en la condición.** Si la entrada termina sin `'\n'`, el ciclo no acaba nunca.
- **Olvidar la lectura siguiente.** En cada camino del ciclo tiene que haber exactamente un avance.
- **Avanzar de más.** Después de un ciclo interno, `c` ya tiene un carácter sin tratar.
- **Contar espacios en lugar de palabras.** Falla con espacios dobles y con la línea vacía.
- **Olvidar el último grupo**, el que termina con el final de la secuencia y no con un espacio.
- **Confundir `'0'` con `0`.** El primero es un carácter; el segundo, un número.

## Resumen

- Una secuencia se recorre hacia adelante, de a un elemento, hasta un final reconocible.
- El esquema es: leer, y mientras no sea el final, tratar y volver a leer.
- `getchar` devuelve `int` para poder informar `EOF`.
- Una **bandera** recuerda en qué situación estás; sirve para contar comienzos de palabra.
- Para tratar palabras completas se alternan dos ciclos: saltar espacios y recorrer la palabra.
- El carácter anterior permite detectar finales; no olvides el último grupo.
- `c - '0'` es el valor de un dígito, y `numero * 10 + dígito` arma el número.
- El costo es proporcional al largo, con memoria constante.

## Ejercicios prácticos

### Ejercicio 1: contar una letra

Escribe un programa que cuente cuántas veces aparece la letra `a`, mayúscula o minúscula, en una línea. Con `Ana ama la casa` debe mostrar `Letras a: 7`.

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

int main(void) {
    int cantidad = 0;

    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c == 'a' || c == 'A') {
            cantidad++;
        }
        c = getchar();
    }

    printf("Letras a: %d\n", cantidad);
    return 0;
}
```

Es el esquema de recorrido, y solo cambia la condición para contar.

</details>

### Ejercicio 2: palabras que empiezan con vocal

Cuenta las palabras que empiezan con una vocal minúscula. Escribe antes el pseudocódigo. Con `el agua es fria y azul` debe mostrar `Empiezan con vocal: 4`.

<details><summary>Ver solución</summary>

```text
cantidad ← 0
en_palabra ← falso
leer c
mientras c no sea el final
    si c es un espacio
        en_palabra ← falso
    si no
        si no en_palabra
            en_palabra ← verdadero
            si c es vocal
                cantidad ← cantidad + 1
    leer c
mostrar cantidad
```

```c
#include <stdio.h>

int main(void) {
    int cantidad = 0;
    bool en_palabra = false;

    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c == ' ') {
            en_palabra = false;
        } else if (!en_palabra) {
            en_palabra = true;
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                cantidad++;
            }
        }
        c = getchar();
    }

    printf("Empiezan con vocal: %d\n", cantidad);
    return 0;
}
```

La vocal se comprueba solo en el comienzo de la palabra, cuando la bandera cambia.

</details>

### Ejercicio 3: paréntesis equilibrados

Determina si los paréntesis de una expresión están equilibrados: cada `)` cierra un `(` anterior y no queda ninguno abierto. `(a + b) * (c - d)` está equilibrada; `(a + b` y `)a(` no.

<details><summary>Ver solución</summary>

**Estrategia:** contar cuántos paréntesis hay abiertos en cada momento. Si la cuenta baja de 0, se cerró uno que no existía. Al final tiene que valer 0.

```c
#include <stdio.h>

int main(void) {
    int abiertos = 0;
    bool valido = true;

    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c == '(') {
            abiertos++;
        } else if (c == ')') {
            abiertos--;
            if (abiertos < 0) {
                valido = false;
            }
        }
        c = getchar();
    }

    if (valido && abiertos == 0) {
        printf("Equilibrada\n");
    } else {
        printf("No equilibrada\n");
    }
    return 0;
}
```

Comparar solo las cantidades no alcanza: `)a(` tiene uno de cada uno y está mal. La bandera `valido` recuerda que en algún momento la cuenta fue negativa.

</details>

### Ejercicio 4: encontrar los errores

Este programa debería contar las palabras de una línea, pero tiene dos errores. Haz la prueba de escritorio con `yo` y encuéntralos.

```c
int palabras = 0;
char c = getchar();
while (c != '\n') {
    if (c == ' ') {
        palabras++;
    }
    c = getchar();
}
printf("%d\n", palabras);
```

<details><summary>Ver solución</summary>

Con `yo` no hay ningún espacio y muestra `0`, cuando hay una palabra.

1. Cuenta espacios, no palabras. Se pierde la última palabra y falla con espacios dobles. Hay que contar comienzos con una bandera.
2. `c` es `char` y no se comprueba `EOF`. Si la entrada termina sin salto de línea, el ciclo no acaba nunca. `c` tiene que ser `int` y la condición, `c != '\n' && c != EOF`.

</details>

### Ejercicio 5: el número más grande

Muestra el número más grande que aparece en una línea, o `No hay números` si no hay ninguno. Con `el 15 de mayo de 1810 a las 9` debe mostrar `Mayor: 1810`.

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

int main(void) {
    int mayor = 0;
    bool hay = false;

    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c >= '0' && c <= '9') {
            int numero = 0;
            while (c >= '0' && c <= '9') {
                numero = numero * 10 + (c - '0');
                c = getchar();
            }
            if (!hay || numero > mayor) {
                mayor = numero;
            }
            hay = true;
        } else {
            c = getchar();
        }
    }

    if (hay) {
        printf("Mayor: %d\n", mayor);
    } else {
        printf("No hay números\n");
    }
    return 0;
}
```

La bandera `hay` distingue "no hay números" de "el mayor es 0".

</details>
