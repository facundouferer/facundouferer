---
title: 'Condicionales y bucles'
course: 'cpp'
slug: 'condicionales-y-bucles'
description: 'Toma decisiones con if y switch y repite tareas con while, do while y for, validando la entrada del usuario.'
order: 3
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/variables-tipos-y-entrada) leíste datos y los operaste, pero el programa ejecutaba siempre las mismas líneas, una vez cada una. Ahora resolverás dos problemas: **elegir** qué hacer según los datos y **repetir** sin copiar código.

## Objetivos

- Construir condiciones con operadores de comparación y lógicos.
- Elegir caminos con `if`, `else` y `switch`.
- Repetir con `while`, `do while` y `for`.
- Detectar una entrada inválida.

## Condiciones

Una condición es una expresión que da `true` o `false`. Se comparan valores con `==`, `!=`, `<`, `<=`, `>` y `>=`, y se combinan con `&&` (y), `||` (o) y `!` (no). `&&` y `||` evalúan de izquierda a derecha y se detienen en cuanto el resultado está decidido.

```cpp
#include <iostream>

int main() {
    const int edad{20};
    const bool tiene_entrada{true};

    if (edad < 18) {
        std::cout << "Menor de edad\n";
    } else if (!tiene_entrada) {
        std::cout << "Falta la entrada\n";
    } else {
        std::cout << "Puede pasar\n";
    }
    return 0;
}
```

Salida:

```text
Puede pasar
```

Solo se ejecuta **la primera** rama cuya condición es verdadera. Para una elección corta entre dos valores existe el operador condicional: `condición ? a : b`.

## `switch`

Cuando comparas un entero o un carácter contra varios valores fijos, `switch` es más claro que una cadena de `if`.

```cpp
#include <iostream>

int main() {
    const char opcion{'b'};

    switch (opcion) {
        case 'a':
            std::cout << "Alta\n";
            break;
        case 'b':
        case 'B':
            std::cout << "Baja\n";
            break;
        default:
            std::cout << "Opción desconocida\n";
            break;
    }
    return 0;
}
```

Salida:

```text
Baja
```

`break` sale del `switch`. Sin él, la ejecución continúa en el caso siguiente. Dos etiquetas seguidas, como `'b'` y `'B'`, comparten el mismo código.

## `while` y `do while`

`while` repite **mientras** la condición sea verdadera y la comprueba antes de cada vuelta. `do while` comprueba al final, así que ejecuta el cuerpo al menos una vez.

```cpp
#include <iostream>

int main() {
    int numero{4096};
    int digitos{0};

    do {
        numero /= 10;
        ++digitos;
    } while (numero != 0);

    std::cout << "Dígitos: " << digitos << '\n';
    return 0;
}
```

Salida:

```text
Dígitos: 4
```

Usamos `do while` porque incluso el `0` tiene un dígito.

## Validar lo que escribe el usuario

Una lectura puede fallar, y la propia expresión `std::cin >> x` sirve como condición: es falsa si no se pudo leer. Esto permite leer hasta que se acaben los datos o aparezca algo que no es un número.

<!-- check: stdin "10 20 5 fin\n" -->
```cpp
#include <iostream>

int main() {
    int suma{0};
    int valor{};

    while (std::cin >> valor) {
        suma += valor;
    }
    std::cout << "Suma: " << suma << '\n';
    return 0;
}
```

Salida:

```text
Suma: 35
```

## `for`

`for` reúne en una línea el inicio, la condición y el avance. Es la opción natural cuando cuentas repeticiones.

```cpp
#include <iostream>

int main() {
    for (int i{1}; i <= 10; ++i) {
        if (i % 2 != 0) {
            continue;  // salta los impares
        }
        if (i > 8) {
            break;     // termina el bucle
        }
        std::cout << i << ' ';
    }
    std::cout << '\n';
    return 0;
}
```

Salida:

```text
2 4 6 8
```

La variable `i` solo existe dentro del bucle. Declara cada variable en el **ámbito** más pequeño posible: el par de llaves donde se usa.

## Errores comunes

- **Escribir `=` en lugar de `==`.** `if (x = 0)` asigna; las advertencias suelen avisarlo.
- **Olvidar el `break` en un `switch`.** La ejecución cae al siguiente caso.
- **Bucles infinitos.** Si nada cambia la condición, el bucle no termina. En la terminal se interrumpe con Ctrl+C.
- **Equivocarse por uno.** `i < 10` hace una vuelta menos que `i <= 10`.
- **Poner `;` después de `if (...)` o `for (...)`.** El cuerpo queda vacío.

## Resumen

- `if` elige entre caminos según una condición; `switch` compara contra valores constantes.
- `while` comprueba antes; `do while`, después; `for` es ideal para contar.
- `break` sale y `continue` pasa a la siguiente vuelta.
- `std::cin >> x` indica si la lectura tuvo éxito.

## Ejercicios prácticos

### Ejercicio 1: par o impar

Lee un entero, comprueba que la lectura sea válida e indica si es par o impar.

<details><summary>Ver solución</summary>

<!-- check: stdin "7\n" -->
```cpp
#include <iostream>

int main() {
    int n{};
    if (!(std::cin >> n)) {
        std::cout << "Entrada inválida\n";
        return 1;
    }
    std::cout << (n % 2 == 0 ? "Par" : "Impar") << '\n';
    return 0;
}
```

Salida:

```text
Impar
```

</details>

### Ejercicio 2: tabla de multiplicar

Muestra la tabla del 7 del 1 al 5.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

int main() {
    for (int i{1}; i <= 5; ++i) {
        std::cout << "7 x " << i << " = " << 7 * i << '\n';
    }
    return 0;
}
```

Salida:

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
```

</details>

### Ejercicio 3: factorial

Calcula el factorial de 10 con un bucle.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

int main() {
    long long factorial{1};
    for (int i{2}; i <= 10; ++i) {
        factorial *= i;
    }
    std::cout << factorial << '\n';
    return 0;
}
```

Salida:

```text
3628800
```

`long long` da margen: el factorial crece muy rápido y pronto supera el rango de `int`.

</details>
