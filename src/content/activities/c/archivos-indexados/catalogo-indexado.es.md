---
course: 'c'
lesson: 'archivos-indexados'
slug: 'catalogo-indexado'
title: 'Catálogo de libros con índice'
description: 'Escribe un programa que administra un catálogo de libros en un archivo y lo consulta mediante un índice en memoria que se guarda en disco.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 120
objectives:
  - 'Construir un índice y usarlo para leer un registro directamente.'
  - 'Mantener el índice coherente con los datos en altas y bajas.'
  - 'Guardar el índice y reconstruirlo cuando no sirve.'
requirements:
  - 'Cada libro tiene código, título, precio y un campo activo. libros.dat guarda registros de tamaño fijo.'
  - 'El índice se busca con búsqueda binaria. Una consulta lee como máximo un registro de libros.dat.'
  - 'Un alta con un código repetido se rechaza. Las altas válidas se escriben al final del archivo.'
  - 'Una baja es lógica y quita la entrada del índice.'
  - 'El listado muestra los libros activos ordenados por código sin ordenar el archivo.'
  - 'Al terminar, guarda el índice en libros.idx. Una función abrir_indice lo carga y, si falta o está incompleto, lo reconstruye desde los datos.'
  - 'Libera toda la memoria y cierra los archivos en todos los caminos.'
  - 'Con las operaciones de ejemplo, la salida coincide exactamente.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic catalogo.c -o catalogo.'
exampleOutput: |
  Índice: reconstruido con 3 libros
  Buscar 205: Rayuela, $9500 (posición 1)
  Buscar 300: no está
  Alta 150: posición 3
  Alta 205: rechazada
  Baja 310: sí
  Listado
  150 Ficciones $8200
  205 Rayuela $9500
  420 El Aleph $7800
  Índice guardado: 3 entradas
extensionChallenges:
  - 'Agrega un segundo índice por título.'
  - 'Escribe la compactación: genera un archivo sin los inactivos y reconstruye el índice.'
  - 'Mide cuántas lecturas hace la búsqueda con índice y sin él en un archivo de 10 000 libros.'
deliveryTips:
  - 'Escribe una función que construya el índice y úsala como referencia: después de cada operación, el índice en memoria tiene que ser igual al reconstruido.'
  - 'Los datos se escriben antes que el índice.'
  - 'Compila con -fsanitize=address mientras desarrollas.'
---

## Contexto

Una librería guarda su catálogo en un archivo. Con miles de libros, recorrerlo entero en cada consulta es lento. Un índice en memoria permite llegar al libro con una sola lectura.

## Consigna

1. **Dibuja** el archivo de datos con sus posiciones y el índice que le corresponde. Actualiza el dibujo después de cada operación del ejemplo.

2. **Escribe el pseudocódigo** del alta, con el orden de los pasos y lo que pasa si uno falla.

3. Escribe `catalogo.c` a partir de este esqueleto:

   ```c
   #include <stdio.h>
   #include <stdlib.h>

   struct libro {
       int codigo;
       char titulo[32];
       int precio;
       bool activo;
   };

   struct entrada {
       int codigo;
       long posicion;
   };

   struct indice {
       struct entrada *entradas;
       size_t cantidad;
   };

   bool construir(FILE *datos, struct indice *idx);
   bool abrir_indice(const char *ruta, FILE *datos, struct indice *idx);
   bool guardar_indice(const char *ruta, const struct indice *idx);
   long buscar(const struct indice *idx, int codigo);
   bool agregar(FILE *datos, struct indice *idx, const struct libro *l);
   bool dar_de_baja(FILE *datos, struct indice *idx, int codigo);
   void listar(FILE *datos, const struct indice *idx);

   int main(void) {
       struct libro iniciales[] = {
           {420, "El Aleph", 7800, true},
           {205, "Rayuela", 9500, true},
           {310, "Sobre heroes y tumbas", 11000, true},
       };
       // crea libros.dat, abre el índice y realiza las operaciones del ejemplo
       return EXIT_SUCCESS;
   }
   ```

4. Compila sin advertencias:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic catalogo.c -o catalogo
   ```

5. Prueba cargar el índice guardado, y también borrarlo y truncarlo para comprobar que se reconstruye.

## Criterios de evaluación

- [ ] El índice queda ordenado después de cada alta y cada baja.
- [ ] Las posiciones de los demás libros no cambian con una baja.
- [ ] Una consulta de un código inexistente no lee el archivo de datos.
- [ ] El índice se reconstruye si el archivo falta o está incompleto.
- [ ] No hay fugas de memoria ni archivos sin cerrar.
- [ ] La salida con las operaciones de ejemplo coincide exactamente.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
