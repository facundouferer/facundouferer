class Cart:
    def __init__(self) -> None:
        self.items: dict[str, float] = {}

    def add(self, name: str, price: float) -> None:
        if price <= 0:
            raise ValueError("the price must be positive")
        self.items[name] = price

    def total(self, discount: float = 0) -> float:
        if not 0 <= discount <= 100:
            raise ValueError("discount out of range")
        return sum(self.items.values()) * (100 - discount) / 100

    def most_expensive(self) -> str | None:
        if not self.items:
            return None
        return max(self.items, key=lambda name: self.items[name])
