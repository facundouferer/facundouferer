from dataclasses import dataclass


@dataclass
class Employee:
    name: str
    salary: int

    def __post_init__(self):
        if self.salary <= 0:
            raise ValueError(f"invalid salary: {self.salary}")

    def pay(self):
        return self.salary


@dataclass
class Manager(Employee):
    bonus: int = 0

    def pay(self):
        return super().pay() + self.bonus


@dataclass
class Seller(Employee):
    sales: int = 0

    def pay(self):
        return super().pay() + self.sales * 5 // 100


team = [Employee("Anna", 900000), Manager("Luke", 1200000, 300000), Seller("Sol", 700000, 2000000)]

for person in team:
    print(f"{person.name:<6}{person.pay():>9}")

print(f"Total: {sum(person.pay() for person in team)}")
print(team[1])

try:
    Employee("Eve", -1)
except ValueError as error:
    print(error)
