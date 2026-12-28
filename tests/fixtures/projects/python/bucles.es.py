# check-stdin: "8\n4\n15\n10\n6\n-1\n"
cantidad = 0
suma = 0
aprobados = 0
mayor = 0

while True:
    nota = int(input("Nota (-1 para terminar): "))
    if nota == -1:
        break
    if nota < 1 or nota > 10:
        print("Nota fuera de rango")
        continue
    cantidad += 1
    suma += nota
    if nota >= 6:
        aprobados += 1
    if nota > mayor:
        mayor = nota

print()
if cantidad == 0:
    print("No hay notas")
else:
    print(f"Notas válidas: {cantidad}")
    print(f"Promedio: {suma / cantidad:.2f}")
    print(f"Aprobados: {aprobados}")
    print(f"Nota más alta: {mayor}")
    for i in range(cantidad):
        print("*", end="")
    print()
