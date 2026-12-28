---
title: 'Herencia e interfaces'
course: 'csharp'
slug: 'herencia-e-interfaces'
description: 'Reutiliza y especializa clases con herencia, usa polimorfismo con virtual y override y define contratos con clases abstractas e interfaces.'
order: 9
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/clases-y-objetos) modelaste un tipo a la vez. Cuando varios tipos se parecen (empleados y gerentes, círculos y cuadrados), repetir código es frágil. La **herencia** y las **interfaces** permiten compartir comportamiento y tratar objetos distintos de la misma manera.

## Objetivos

- Derivar una clase de otra y llamar al constructor base.
- Redefinir comportamiento con `virtual` y `override`.
- Declarar clases abstractas y selladas.
- Definir e implementar interfaces.
- Elegir entre una clase abstracta y una interfaz.

## Heredar

Una clase **derivada** obtiene los miembros de su **clase base** y puede agregar otros. Se escribe con `:`; `base(...)` llama al constructor de la clase base:

```csharp
var jefa = new Gerente("Marta", 3000m, 500m);

Console.WriteLine(jefa.Nombre);
Console.WriteLine($"{jefa.Pago():F2}");
Console.WriteLine(jefa);

class Empleado
{
    public Empleado(string nombre, decimal salario)
    {
        Nombre = nombre;
        Salario = salario;
    }

    public string Nombre { get; }
    protected decimal Salario { get; }

    public virtual decimal Pago() => Salario;

    public override string ToString() => $"{Nombre}: {Pago():F2}";
}

class Gerente : Empleado
{
    private readonly decimal bono;

    public Gerente(string nombre, decimal salario, decimal bono)
        : base(nombre, salario)
    {
        this.bono = bono;
    }

    public override decimal Pago() => base.Pago() + bono;
}
```

Salida:

```text
Marta
3500.00
Marta: 3500.00
```

- `protected` es accesible para la clase y sus derivadas.
- `virtual` marca un método que puede redefinirse; `override` lo redefine.
- Todas las clases heredan de `object`, que ofrece `ToString()`; `Console.WriteLine` lo usa para mostrar objetos.

C# admite **una sola** clase base.

## Polimorfismo

Una variable del tipo base puede referirse a un objeto derivado, y al llamar un método virtual se ejecuta la versión del objeto real:

```csharp
Animal[] animales = [new Perro(), new Gato(), new Animal()];

foreach (Animal animal in animales)
{
    Console.WriteLine(animal.Sonido());
}

class Animal
{
    public virtual string Sonido() => "...";
}

class Perro : Animal
{
    public override string Sonido() => "Guau";
}

class Gato : Animal
{
    public override string Sonido() => "Miau";
}
```

Salida:

```text
Guau
Miau
...
```

El código que recorre el arreglo no necesita saber qué animal es cada uno.

## Clases abstractas y selladas

Una clase `abstract` no se puede instanciar y puede declarar métodos sin cuerpo, que las derivadas **deben** implementar. `sealed` impide que alguien herede:

```csharp
Figura[] figuras = [new Circulo(1), new Cuadrado(2)];

foreach (var figura in figuras)
{
    Console.WriteLine(figura.Describir());
}

abstract class Figura
{
    public abstract double Area();

    public string Describir() => $"{GetType().Name}: {Area():F2}";
}

sealed class Circulo : Figura
{
    private readonly double radio;
    public Circulo(double radio) => this.radio = radio;
    public override double Area() => Math.PI * radio * radio;
}

sealed class Cuadrado : Figura
{
    private readonly double lado;
    public Cuadrado(double lado) => this.lado = lado;
    public override double Area() => lado * lado;
}
```

Salida:

```text
Circulo: 3.14
Cuadrado: 4.00
```

`GetType().Name` devuelve el nombre del tipo real del objeto.

## Interfaces

Una **interfaz** es un contrato: dice qué puede hacer un tipo, no cómo. Por convención su nombre empieza con `I`. Una clase puede implementar varias:

```csharp
IVolador[] voladores = [new Pato(), new Avion()];

foreach (IVolador v in voladores)
{
    v.Volar();
}

new Pato().Nadar();

interface IVolador
{
    void Volar();
}

interface INadador
{
    void Nadar();
}

class Pato : IVolador, INadador
{
    public void Volar() => Console.WriteLine("El pato aletea");
    public void Nadar() => Console.WriteLine("El pato nada");
}

class Avion : IVolador
{
    public void Volar() => Console.WriteLine("El avión despega");
}
```

Salida:

```text
El pato aletea
El avión despega
El pato nada
```

`Pato` y `Avion` no comparten origen, pero ambos saben volar.

## ¿Clase abstracta o interfaz?

| Clase abstracta | Interfaz |
| --- | --- |
| Relación «es un» con estado y código común | Capacidad que pueden tener tipos sin relación |
| Puede tener campos y constructores | No tiene campos de instancia ni constructores |
| Solo una por clase | Varias por clase |

Las interfaces también admiten implementaciones por defecto, pero úsalas con moderación. Si no necesitas estado compartido, empieza con una interfaz; si la relación no es claramente «es un», prefiere que una clase **contenga** otro objeto (composición).

## Errores comunes

- **Olvidar `override`:** el método nuevo solo oculta al anterior y el compilador avisa.
- **Redefinir un método que no es `virtual`:** no compila.
- **No implementar un miembro de la interfaz:** error de compilación.
- **Heredar solo para reutilizar código** entre cosas sin relación.
- **Hacer las implementaciones de la interfaz sin `public`.**

## Resumen

- Una clase derivada hereda de una sola base y usa `base(...)`.
- `virtual` y `override` producen polimorfismo.
- `abstract` obliga a completar; `sealed` cierra.
- Una interfaz define un contrato y se pueden implementar varias.

## Ejercicios prácticos

### Ejercicio 1: vehículos

Crea `Vehiculo` con un método virtual `Ruedas` y una derivada `Moto` que devuelva 2.

<details><summary>Ver solución</summary>

```csharp
Vehiculo v = new Moto();
Console.WriteLine(v.Ruedas());

class Vehiculo
{
    public virtual int Ruedas() => 4;
}

class Moto : Vehiculo
{
    public override int Ruedas() => 2;
}
```

Salida:

```text
2
```

</details>

### Ejercicio 2: notificadores

Define `INotificador` con `Enviar` e implementa correo y SMS. Envía el mismo aviso con ambos.

<details><summary>Ver solución</summary>

```csharp
INotificador[] canales = [new Correo(), new Sms()];

foreach (var canal in canales)
{
    canal.Enviar("Pago recibido");
}

interface INotificador
{
    void Enviar(string mensaje);
}

class Correo : INotificador
{
    public void Enviar(string mensaje) => Console.WriteLine($"Correo: {mensaje}");
}

class Sms : INotificador
{
    public void Enviar(string mensaje) => Console.WriteLine($"SMS: {mensaje}");
}
```

Salida:

```text
Correo: Pago recibido
SMS: Pago recibido
```

</details>

### Ejercicio 3: descuentos

Crea una clase abstracta `Descuento` con `Aplicar(decimal)` y una derivada que reste el 10 %.

<details><summary>Ver solución</summary>

```csharp
Descuento d = new DescuentoDiez();
Console.WriteLine($"{d.Aplicar(200m):F2}");

abstract class Descuento
{
    public abstract decimal Aplicar(decimal precio);
}

class DescuentoDiez : Descuento
{
    public override decimal Aplicar(decimal precio) => precio * 0.90m;
}
```

Salida:

```text
180.00
```

</details>
