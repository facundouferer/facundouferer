---
course: 'python'
lesson: 'modulos-y-entornos-virtuales'
slug: 'reporte-de-ventas'
title: 'Reporte de ventas modular'
description: 'Programa dividido en dos módulos que cuenta ventas con Counter, aplica impuestos y genera JSON.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Separar el código en un módulo propio e importarlo.'
  - 'Usar Counter y json de la biblioteca estándar.'
  - 'Proteger la ejecución con el bloque principal.'
requirements:
  - 'precios.py define IVA con 0.21 y la función con_iva, sin imprimir nada.'
  - 'main.py cuenta las ventas con Counter y recorre el resultado de most_common.'
  - 'Cada línea muestra producto, unidades e importe con IVA con dos decimales.'
  - 'La última línea es el producto más vendido en JSON y el programa se ejecuta desde el bloque principal.'
exampleOutput: |
  $ python3 main.py
  teclado x3: $72600.00
  mouse x2: $21780.00
  cable x1: $3025.00
  [["teclado", 3]]
extensionChallenges:
  - 'Crea un entorno virtual para el proyecto y agrega .venv a .gitignore.'
  - 'Guarda el JSON en un archivo con pathlib.'
deliveryTips:
  - 'Los dos archivos van en la misma carpeta.'
  - 'No llames a tus archivos json.py ni collections.py.'
---

## Contexto

Un negocio quiere un reporte de ventas en el que la regla de impuestos viva en su propio módulo.

## Consigna

1. Crea una carpeta con `precios.py` y `main.py`. En `main.py` parte de este esqueleto:

   ```python
   import precios


   def main():
       ventas = ["teclado", "mouse", "teclado", "cable", "teclado", "mouse"]
       lista = {"teclado": 20000, "mouse": 9000, "cable": 2500}
       # cuenta, muestra cada producto y el JSON


   if __name__ == "__main__":
       main()
   ```

2. Ejecútalo desde esa carpeta con `python3 main.py`. No hace falta instalar paquetes.
3. Compara la salida con la del ejemplo.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] El cálculo con IVA está en `precios.py`.
- [ ] Importar `main.py` o `precios.py` no imprime nada.
- [ ] Solo se usa la biblioteca estándar.
