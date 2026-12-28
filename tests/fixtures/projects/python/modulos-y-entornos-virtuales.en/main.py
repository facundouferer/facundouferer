import json
from collections import Counter

import prices


def main():
    sales = ["keyboard", "mouse", "keyboard", "cable", "keyboard", "mouse"]
    price_list = {"keyboard": 20000, "mouse": 9000, "cable": 2500}
    tally = Counter(sales)

    for product, amount in tally.most_common():
        value = prices.with_vat(price_list[product]) * amount
        print(f"{product} x{amount}: ${value:.2f}")

    print(json.dumps(tally.most_common(1)))


if __name__ == "__main__":
    main()
