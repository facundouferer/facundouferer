producto = "Auriculares"
precio_texto = "18499.5"
unidades_texto = "12"

precio = float(precio_texto)
unidades = int(unidades_texto)
disponible = True
descuento = None

print(f"Producto: {producto} ({len(producto)} letras)")
print(f"Precio: ${precio:.2f}")
print(f"Precio sin decimales: ${int(precio)}")
print(f"Unidades: {unidades}")
print(f"Disponible: {disponible}")
print(f"Descuento: {descuento}")
print(type(precio), type(unidades))
