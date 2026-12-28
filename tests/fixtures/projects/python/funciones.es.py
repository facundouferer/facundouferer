def subtotal(precio, cantidad=1):
    return precio * cantidad


def aplicar_descuento(monto, porcentaje=0):
    return monto - monto * porcentaje // 100


def total_compra(*subtotales):
    return sum(subtotales)


def mostrar_ticket(titulo, **datos):
    print(f"--- {titulo} ---")
    for clave, valor in datos.items():
        print(f"{clave}: {valor}")


pan = subtotal(900, 2)
leche = subtotal(1200, cantidad=3)
queso = subtotal(4500)

bruto = total_compra(pan, leche, queso)
final = aplicar_descuento(bruto, porcentaje=10)

mostrar_ticket("Ticket", pan=pan, leche=leche, queso=queso)
mostrar_ticket("Resumen", bruto=bruto, final=final)
print(f"Ahorro: {bruto - aplicar_descuento(bruto, 10)}")
