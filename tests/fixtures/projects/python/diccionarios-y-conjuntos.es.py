stock = {"yerba": 10, "azúcar": 4, "arroz": 0, "fideos": 7}
ventas = ["yerba", "azúcar", "yerba", "café", "azúcar", "yerba"]
vendidos = {}

for producto in ventas:
    if producto in stock and stock[producto] > 0:
        stock[producto] -= 1
        vendidos[producto] = vendidos.get(producto, 0) + 1
    else:
        print(f"No disponible: {producto}")

for producto, cantidad in stock.items():
    print(f"{producto:<8} {cantidad:>3}")

print(f"Vendidos: {vendidos}")
print(f"Sin ventas: {sorted(set(stock) - set(ventas))}")
print(f"Pedidos sin catálogo: {sorted(set(ventas) - set(stock))}")
