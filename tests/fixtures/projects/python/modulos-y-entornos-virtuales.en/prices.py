VAT = 0.21


def with_vat(price):
    return round(price * (1 + VAT), 2)
