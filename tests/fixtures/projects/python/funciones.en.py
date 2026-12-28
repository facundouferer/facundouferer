def subtotal(price, quantity=1):
    return price * quantity


def apply_discount(amount, percentage=0):
    return amount - amount * percentage // 100


def purchase_total(*subtotals):
    return sum(subtotals)


def show_receipt(title, **data):
    print(f"--- {title} ---")
    for key, value in data.items():
        print(f"{key}: {value}")


bread = subtotal(900, 2)
milk = subtotal(1200, quantity=3)
cheese = subtotal(4500)

gross = purchase_total(bread, milk, cheese)
final = apply_discount(gross, percentage=10)

show_receipt("Receipt", bread=bread, milk=milk, cheese=cheese)
show_receipt("Summary", gross=gross, final=final)
print(f"Saved: {gross - apply_discount(gross, 10)}")
