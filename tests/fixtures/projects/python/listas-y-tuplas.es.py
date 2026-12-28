dias = ["lun", "mar", "mié", "jue", "vie"]
temperaturas = [24, 31, 28, 35, 22]

for dia, grados in zip(dias, temperaturas):
    print(f"{dia}: {grados}")

ordenadas = sorted(temperaturas, reverse=True)
print(f"Original: {temperaturas}")
print(f"Tres más altas: {ordenadas[:3]}")

promedio = sum(temperaturas) / len(temperaturas)
calurosos = []
for dia, grados in zip(dias, temperaturas):
    if grados > promedio:
        calurosos.append((dia, grados))

print(f"Promedio: {promedio:.1f}")
for posicion, (dia, grados) in enumerate(calurosos, start=1):
    print(f"{posicion}. {dia} ({grados})")

maxima = max(temperaturas)
print(f"Día más caluroso: {dias[temperaturas.index(maxima)]}")
