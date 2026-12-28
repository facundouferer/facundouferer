class Account:
    created = 0

    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance
        self.history = []
        Account.created += 1

    @property
    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("the amount must be positive")
        self._balance += amount
        self.history.append(f"+{amount}")

    def withdraw(self, amount):
        if amount > self._balance:
            raise ValueError("insufficient funds")
        self._balance -= amount
        self.history.append(f"-{amount}")

    def __str__(self):
        return f"{self.owner}: ${self.balance}"


anna = Account("Anna", 1000)
luke = Account("Luke")

anna.deposit(500)
anna.withdraw(200)
luke.deposit(300)

for operation, amount in [(luke.withdraw, 900), (anna.deposit, -5)]:
    try:
        operation(amount)
    except ValueError as error:
        print(f"Rejected: {error}")

print(anna)
print(luke)
print(f"Anna's history: {anna.history}")
print(f"Accounts created: {Account.created}")
