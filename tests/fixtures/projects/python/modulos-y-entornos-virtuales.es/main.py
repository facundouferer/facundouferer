import json
from collections import Counter

import precios


def main():
    ventas = ["teclado", "mouse", "teclado", "cable", "teclado", "mouse"]
    lista = {"teclado": 20000, "mouse": 9000, "cable": 2500}
    conteo = Counter(ventas)

    for producto, cantidad in conteo.most_common():
        importe = precios.con_iva(lista[producto]) * cantidad
        print(f"{producto} x{cantidad}: ${importe:.2f}")

    print(json.dumps(conteo.most_common(1)))


if __name__ == "__main__":
    main()
