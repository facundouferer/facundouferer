---
course: 'cpp'
lesson: 'constructores-y-raii'
slug: 'turnos-de-laboratorio'
title: 'Turnos de un laboratorio'
description: 'Programa en el que cada turno se abre en el constructor y se cierra solo en el destructor, para observar el orden de construcción y destrucción.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Escribir constructores con lista de inicialización y delegación.'
  - 'Predecir cuándo se ejecuta cada destructor.'
  - 'Aplicar la regla del cero con un std::vector como miembro.'
requirements:
  - 'La class Turno recibe persona y minutos; si los minutos no son positivos usa 15. Al construirse muestra Abre turno de, la persona y los minutos entre paréntesis.'
  - 'Un constructor explicit que solo recibe la persona delega en el anterior con 30 minutos.'
  - 'El destructor muestra Cierra turno de y la persona.'
  - 'Guarda las mediciones en un std::vector<int> privado, con void anotar(int valor) y cantidad() const.'
  - 'En main crea primero el turno de Ada. Después llama a una función practica que abre el turno de Bruno con -5 minutos, anota 7 y 9 y muestra Mediciones:.'
  - 'Luego, en un bloque interno, abre el turno de Carla con 10 minutos y muestra sus mediciones; fuera del bloque muestra Fin del día.'
  - 'La salida coincide exactamente con la del ejemplo y compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  Abre turno de Ada (30 min)
  Abre turno de Bruno (15 min)
  Mediciones: 2
  Cierra turno de Bruno
  Abre turno de Carla (10 min)
  Mediciones: 0
  Cierra turno de Carla
  Fin del día
  Cierra turno de Ada
extensionChallenges:
  - 'Muestra en el destructor cuántas mediciones tenía el turno.'
  - 'Añade otro turno después de Ada y predice en qué orden se cierran antes de ejecutar.'
deliveryTips:
  - 'No llames al destructor a mano: se ejecuta solo al salir del bloque.'
  - 'Escribe la lista de inicialización en el mismo orden en que declaras los miembros.'
---

## Contexto

En un laboratorio compartido, nadie debe olvidarse de cerrar su turno. Si el cierre está en el destructor, ocurre siempre.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <iostream>
   #include <string>
   #include <vector>

   class Turno {
       // constructores, destructor y miembros
   };

   int main() {
       // abre los turnos como pide la consigna
       return 0;
   }
   ```

2. Compila con el comando del curso. El programa debe **compilar sin advertencias**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa
   ```

3. Antes de ejecutar, anota el orden en que esperas ver los cierres y compáralo.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] Los miembros se inicializan en la lista del constructor.
- [ ] No hay `new` ni `delete`.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
