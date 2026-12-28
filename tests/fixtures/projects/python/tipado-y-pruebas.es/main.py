from carrito import Carrito


def main() -> None:
    carrito = Carrito()
    print(f"Vacío: {carrito.total():.2f} {carrito.mas_caro()}")
    carrito.agregar("pan", 900)
    carrito.agregar("queso", 4500)
    print(f"Total: {carrito.total():.2f}")
    print(f"Con 10 %: {carrito.total(10):.2f}")
    print(f"Más caro: {carrito.mas_caro()}")
    try:
        carrito.agregar("sal", 0)
    except ValueError as error:
        print(f"Rechazado: {error}")


if __name__ == "__main__":
    main()
