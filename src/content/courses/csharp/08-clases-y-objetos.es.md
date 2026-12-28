---
title: 'Clases y objetos'
course: 'csharp'
slug: 'clases-y-objetos'
description: 'Modela datos y comportamiento con clases: campos, propiedades, constructores, encapsulamiento, sobrecarga y miembros estáticos.'
order: 8
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/arreglos-y-cadenas) agrupaste muchos valores del mismo tipo. Pero los datos de una cuenta bancaria son distintos entre sí (titular, saldo) y además tienen reglas. Las **clases** reúnen en un solo tipo los datos y las operaciones que los protegen.

## Objetivos

- Definir clases y crear objetos.
- Declarar propiedades y constructores.
- Encapsular el estado y validar cambios.
- Escribir métodos y sobrecargas.
- Usar miembros estáticos.

## Clase y objeto

Una **clase** es el molde; un **objeto** (o instancia) es cada cosa creada con él mediante `new`. En un archivo con instrucciones de nivel superior, las declaraciones de tipos van **después** de ellas:

```csharp
var libro = new Libro("Rayuela", 600);
libro.Leer(150);
libro.Leer(50);
Console.WriteLine(libro.Descripcion());

class Libro
{
    public string Titulo { get; }
    public int Paginas { get; }
    public int Leidas { get; private set; }

    public Libro(string titulo, int paginas)
    {
        Titulo = titulo;
        Paginas = paginas;
    }

    public void Leer(int cantidad)
    {
        Leidas += cantidad;
    }

    public string Descripcion() => $"{Titulo}: {Leidas}/{Paginas} páginas";
}
```

Salida:

```text
Rayuela: 200/600 páginas
```

El **constructor** tiene el nombre de la clase, no declara tipo de retorno y deja el objeto en un estado válido.

## Propiedades y encapsulamiento

Una **propiedad** se usa como un dato, pero controla cómo se lee y se escribe:

- `{ get; set; }` permite leer y modificar.
- `{ get; }` solo se asigna en el constructor.
- `{ get; private set; }` se lee desde fuera, pero solo la clase la cambia.
- `{ get; init; }` se asigna al crear el objeto y después queda fija.

**Encapsular** significa ocultar el estado y ofrecer operaciones que respeten las reglas. Aquí nadie puede poner un saldo negativo:

```csharp
var cuenta = new Cuenta("Lucía") { Alias = "ahorros" };
cuenta.Depositar(100m);

Console.WriteLine(cuenta.Retirar(500m));
Console.WriteLine(cuenta.Retirar(30m));
Console.WriteLine($"{cuenta.Titular} ({cuenta.Alias}): {cuenta.Saldo:F2}");

class Cuenta
{
    private decimal saldo;

    public Cuenta(string titular) => Titular = titular;

    public string Titular { get; }
    public string Alias { get; init; } = "sin alias";
    public decimal Saldo => saldo;

    public void Depositar(decimal monto)
    {
        if (monto > 0m)
        {
            saldo += monto;
        }
    }

    public bool Retirar(decimal monto)
    {
        if (monto <= 0m || monto > saldo)
        {
            return false;
        }
        saldo -= monto;
        return true;
    }
}
```

Salida:

```text
False
True
Lucía (ahorros): 70.00
```

`saldo` es un **campo** privado: una variable que pertenece a cada objeto. `Saldo` es una propiedad de solo lectura calculada. Las llaves después de `new Cuenta(...)` son un **inicializador de objeto**.

## Sobrecarga y `this`

Una clase puede tener varios constructores o métodos con el mismo nombre si sus parámetros difieren. `this` se refiere al objeto actual, y `: this(...)` hace que un constructor llame a otro:

```csharp
var a = new Rectangulo(3, 4);
var b = new Rectangulo(5);

Console.WriteLine(a.Area());
Console.WriteLine(b.Area());
Console.WriteLine(a.Area(2));

class Rectangulo
{
    private readonly int ancho;
    private readonly int alto;

    public Rectangulo(int ancho, int alto)
    {
        this.ancho = ancho;
        this.alto = alto;
    }

    public Rectangulo(int lado) : this(lado, lado)
    {
    }

    public int Area() => ancho * alto;
    public int Area(int copias) => Area() * copias;
}
```

Salida:

```text
12
25
24
```

`readonly` impide reasignar un campo después del constructor.

## Referencias y miembros estáticos

Como los arreglos, los objetos se manejan por **referencia**: asignarlos no los copia. Un miembro `static` pertenece a la clase y no a cada objeto:

```csharp
var uno = new Contador();
var dos = uno;
dos.Sumar();
var tres = new Contador();

Console.WriteLine(uno.Valor);
Console.WriteLine(tres.Valor);
Console.WriteLine(Contador.Creados);

class Contador
{
    public static int Creados { get; private set; }
    public int Valor { get; private set; }

    public Contador() => Creados++;

    public void Sumar() => Valor++;
}
```

Salida:

```text
1
0
2
```

Se crearon dos objetos, no tres: `uno` y `dos` apuntan al mismo.

## Errores comunes

- **Olvidar `new`** al crear un objeto.
- **Hacer públicos los campos** y perder el control sobre los cambios.
- **No inicializar una propiedad `string`** en el constructor: el compilador avisa.
- **Creer que `b = a` crea una copia.**
- **Escribir las clases antes de las instrucciones** de nivel superior: no compila.

## Resumen

- Una clase define datos y comportamiento; `new` crea objetos.
- Las propiedades controlan el acceso y el constructor garantiza un estado inicial válido.
- `private` protege el estado.
- La sobrecarga permite varias firmas con el mismo nombre.
- `static` pertenece a la clase.

## Ejercicios prácticos

### Ejercicio 1: círculo

Crea una clase `Circulo` con radio de solo lectura y un método que devuelva el área.

<details><summary>Ver solución</summary>

```csharp
var circulo = new Circulo(2);
Console.WriteLine($"{circulo.Area():F2}");

class Circulo
{
    public Circulo(double radio) => Radio = radio;

    public double Radio { get; }

    public double Area() => Math.PI * Radio * Radio;
}
```

Salida:

```text
12.57
```

</details>

### Ejercicio 2: semáforo

Crea una clase con un color y un método `Avanzar` que pase de rojo a verde, a amarillo y de nuevo a rojo.

<details><summary>Ver solución</summary>

```csharp
var semaforo = new Semaforo();

for (int i = 0; i < 4; i++)
{
    Console.Write($"{semaforo.Color} ");
    semaforo.Avanzar();
}
Console.WriteLine();

class Semaforo
{
    public string Color { get; private set; } = "rojo";

    public void Avanzar()
    {
        Color = Color switch
        {
            "rojo" => "verde",
            "verde" => "amarillo",
            _ => "rojo"
        };
    }
}
```

Salida:

```text
rojo verde amarillo rojo 
```

</details>

### Ejercicio 3: inventario

Define `Producto` con nombre y stock privado para escribir, con un método `Vender` que rechace cantidades mayores que el stock.

<details><summary>Ver solución</summary>

```csharp
var mouse = new Producto("Mouse", 3);

Console.WriteLine(mouse.Vender(5));
Console.WriteLine(mouse.Vender(2));
Console.WriteLine(mouse.Stock);

class Producto
{
    public Producto(string nombre, int stock)
    {
        Nombre = nombre;
        Stock = stock;
    }

    public string Nombre { get; }
    public int Stock { get; private set; }

    public bool Vender(int cantidad)
    {
        if (cantidad <= 0 || cantidad > Stock)
        {
            return false;
        }
        Stock -= cantidad;
        return true;
    }
}
```

Salida:

```text
False
True
1
```

</details>
