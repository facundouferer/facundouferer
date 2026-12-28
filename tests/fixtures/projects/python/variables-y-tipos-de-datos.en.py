product = "Headphones"
price_text = "18499.5"
units_text = "12"

price = float(price_text)
units = int(units_text)
available = True
discount = None

print(f"Product: {product} ({len(product)} letters)")
print(f"Price: ${price:.2f}")
print(f"Price without decimals: ${int(price)}")
print(f"Units: {units}")
print(f"Available: {available}")
print(f"Discount: {discount}")
print(type(price), type(units))
