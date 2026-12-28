# check-stdin: "15750\n4\n"
total = int(input("Total de la cuenta: "))
personas = int(input("Personas: "))
print()

propina = total * 10 // 100
con_propina = total + propina
parte = con_propina // personas
resto = con_propina % personas

print(f"Propina: ${propina}")
print(f"Total con propina: ${con_propina}")
print(f"Cada persona paga: ${parte}")
print(f"Falta repartir: ${resto}")
print(f"Reparto exacto: {resto == 0}")
