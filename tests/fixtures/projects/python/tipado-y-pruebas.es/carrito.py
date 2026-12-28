class Carrito:
    def __init__(self) -> None:
        self.items: dict[str, float] = {}

    def agregar(self, nombre: str, precio: float) -> None:
        if precio <= 0:
            raise ValueError("el precio debe ser positivo")
        self.items[nombre] = precio

    def total(self, descuento: float = 0) -> float:
        if not 0 <= descuento <= 100:
            raise ValueError("descuento fuera de rango")
        return sum(self.items.values()) * (100 - descuento) / 100

    def mas_caro(self) -> str | None:
        if not self.items:
            return None
        return max(self.items, key=lambda nombre: self.items[nombre])
