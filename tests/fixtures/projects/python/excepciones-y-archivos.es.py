from pathlib import Path


def leer_gasto(linea):
    concepto, monto = linea.split(";")
    valor = int(monto)
    if valor <= 0:
        raise ValueError("el monto debe ser positivo")
    return concepto, valor


ruta = Path("gastos.txt")
ruta.write_text("luz;8500\ngas;abc\nagua;3200\nalquiler;-10\nred;6000\n", encoding="utf-8")

total = 0
with open(ruta, encoding="utf-8") as archivo:
    for numero, linea in enumerate(archivo, start=1):
        try:
            concepto, valor = leer_gasto(linea.strip())
        except ValueError as error:
            print(f"Línea {numero} ignorada: {error}")
        else:
            total += valor
            print(f"{concepto}: {valor}")

Path("resumen.txt").write_text(f"Total: {total}\n", encoding="utf-8")
print(Path("resumen.txt").read_text(encoding="utf-8").strip())

try:
    Path("anterior.txt").read_text(encoding="utf-8")
except FileNotFoundError:
    print("No hay resumen anterior")
