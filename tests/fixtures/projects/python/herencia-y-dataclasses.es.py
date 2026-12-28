from dataclasses import dataclass


@dataclass
class Empleado:
    nombre: str
    sueldo: int

    def __post_init__(self):
        if self.sueldo <= 0:
            raise ValueError(f"sueldo inválido: {self.sueldo}")

    def pago(self):
        return self.sueldo


@dataclass
class Gerente(Empleado):
    bono: int = 0

    def pago(self):
        return super().pago() + self.bono


@dataclass
class Vendedor(Empleado):
    ventas: int = 0

    def pago(self):
        return super().pago() + self.ventas * 5 // 100


equipo = [Empleado("Ana", 900000), Gerente("Luis", 1200000, 300000), Vendedor("Sol", 700000, 2000000)]

for persona in equipo:
    print(f"{persona.nombre:<6}{persona.pago():>9}")

print(f"Total: {sum(persona.pago() for persona in equipo)}")
print(equipo[1])

try:
    Empleado("Eva", -1)
except ValueError as error:
    print(error)
