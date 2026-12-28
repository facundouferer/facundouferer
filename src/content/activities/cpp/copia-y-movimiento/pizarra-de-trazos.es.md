---
course: 'cpp'
lesson: 'copia-y-movimiento'
slug: 'pizarra-de-trazos'
title: 'Pizarra que se copia y se mueve'
description: 'Clase que gestiona a mano sus trazos y aplica la regla de los cinco para que copiar sea independiente y mover deje vacío el origen.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 60
objectives:
  - 'Aplicar la regla de los cinco a una clase que gestiona un recurso.'
  - 'Comprobar que una copia es independiente.'
  - 'Mover un recurso dejando el origen en un estado seguro.'
requirements:
  - 'La class Pizarra guarda un std::string* creado con new en el constructor y lo libera en el destructor.'
  - 'Define el constructor de copia, el de movimiento con std::exchange y noexcept, y una asignación que reciba el parámetro por valor e intercambie.'
  - 'Ofrece dibujar(char), que no hace nada si la pizarra quedó sin recurso; texto() const, que devuelve texto vacío en ese caso; y vacia() const.'
  - 'Una función mostrar escribe el nombre, dos puntos y los trazos entre corchetes, o sin pizarra.'
  - 'Dibuja / y o en original; copia y dibuja x en la copia; muestra ambas. Mueve original a destino y muestra destino y original.'
  - 'Asigna copia a original, dibuja + en original y muestra original y copia.'
  - 'La salida coincide exactamente con la del ejemplo y compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  original: [/o]
  copia: [/ox]
  destino: [/o]
  original: sin pizarra
  original: [/ox+]
  copia: [/ox]
extensionChallenges:
  - 'Cambia el puntero crudo por std::unique_ptr y observa qué operaciones dejan de ser necesarias.'
  - 'Muestra un mensaje en cada operación especial para ver cuándo se llama.'
deliveryTips:
  - 'La copia debe crear un texto nuevo, no copiar el puntero.'
  - 'Después de mover, el origen se puede volver a usar solo porque le asignas otro valor.'
---

## Contexto

Una aplicación de dibujo duplica pizarras y también las traspasa de una ventana a otra. Los dos gestos deben comportarse distinto.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <iostream>
   #include <string>
   #include <utility>

   class Pizarra {
   public:
       // las cinco operaciones y la interfaz

   private:
       std::string* trazos_;
   };

   int main() {
       // sigue los pasos de la consigna
       return 0;
   }
   ```

2. Compila con el comando del curso. El programa debe **compilar sin advertencias**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa
   ```

3. Ejecútalo y compara con la salida de ejemplo.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] Están definidas las cinco operaciones.
- [ ] Ningún objeto libera dos veces el mismo texto.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
