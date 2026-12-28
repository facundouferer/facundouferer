from pathlib import Path


def read_expense(line):
    item, amount = line.split(";")
    value = int(amount)
    if value <= 0:
        raise ValueError("the amount must be positive")
    return item, value


path = Path("expenses.txt")
path.write_text("power;8500\ngas;abc\nwater;3200\nrent;-10\nweb;6000\n", encoding="utf-8")

total = 0
with open(path, encoding="utf-8") as file:
    for number, line in enumerate(file, start=1):
        try:
            item, value = read_expense(line.strip())
        except ValueError as error:
            print(f"Line {number} skipped: {error}")
        else:
            total += value
            print(f"{item}: {value}")

Path("summary.txt").write_text(f"Total: {total}\n", encoding="utf-8")
print(Path("summary.txt").read_text(encoding="utf-8").strip())

try:
    Path("previous.txt").read_text(encoding="utf-8")
except FileNotFoundError:
    print("There is no previous summary")
