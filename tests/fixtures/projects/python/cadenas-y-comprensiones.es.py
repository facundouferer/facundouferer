crudos = [
    "  ana GÓMEZ ; ANA@MAIL.COM ",
    "luis pérez;luis@mail.com",
    "   ",
    "sol  díaz ; sol.mail.com",
]


def limpiar(linea):
    nombre, correo = linea.split(";")
    return " ".join(nombre.split()).title(), correo.strip().lower()


contactos = [limpiar(linea) for linea in crudos if linea.strip()]
validos = {nombre: correo for nombre, correo in contactos if "@" in correo}

for nombre, correo in validos.items():
    print(f"{nombre:<12}|{correo}")

iniciales = ["".join(parte[0] for parte in nombre.split()) for nombre in validos]
print(f"Iniciales: {', '.join(iniciales)}")
print(f"Descartados: {len(crudos) - len(validos)}")
print(f"Todos de mail.com: {all(c.endswith('@mail.com') for c in validos.values())}")
