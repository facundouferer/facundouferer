stock = {"tea": 10, "sugar": 4, "rice": 0, "pasta": 7}
sales = ["tea", "sugar", "tea", "coffee", "sugar", "tea"]
sold = {}

for product in sales:
    if product in stock and stock[product] > 0:
        stock[product] -= 1
        sold[product] = sold.get(product, 0) + 1
    else:
        print(f"Not available: {product}")

for product, amount in stock.items():
    print(f"{product:<8} {amount:>3}")

print(f"Sold: {sold}")
print(f"Without sales: {sorted(set(stock) - set(sales))}")
print(f"Ordered but not listed: {sorted(set(sales) - set(stock))}")
