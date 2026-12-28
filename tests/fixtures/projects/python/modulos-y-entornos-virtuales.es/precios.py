IVA = 0.21


def con_iva(precio):
    return round(precio * (1 + IVA), 2)
