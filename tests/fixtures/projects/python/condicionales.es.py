# check-stdin: "7\nnacional\n"
peso = float(input("Peso en kg: "))
destino = input("Destino (local, nacional o exterior): ")
print()

if peso <= 0:
    print("Peso inválido")
else:
    if peso <= 1:
        base = 2000
    elif peso <= 5:
        base = 3500
    else:
        base = 6000

    match destino:
        case "local":
            total = base
        case "nacional":
            total = base * 2
        case "exterior":
            total = base * 5
        case _:
            total = None

    if total is None:
        print("Destino desconocido")
    else:
        envio = "gratis" if total >= 30000 else "con cargo"
        print(f"Costo base: ${base}")
        print(f"Total: ${total}")
        print(f"Seguro: {envio}")
