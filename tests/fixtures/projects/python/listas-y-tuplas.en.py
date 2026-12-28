days = ["mon", "tue", "wed", "thu", "fri"]
temperatures = [24, 31, 28, 35, 22]

for day, degrees in zip(days, temperatures):
    print(f"{day}: {degrees}")

ranked = sorted(temperatures, reverse=True)
print(f"Original: {temperatures}")
print(f"Top three: {ranked[:3]}")

average = sum(temperatures) / len(temperatures)
hot = []
for day, degrees in zip(days, temperatures):
    if degrees > average:
        hot.append((day, degrees))

print(f"Average: {average:.1f}")
for position, (day, degrees) in enumerate(hot, start=1):
    print(f"{position}. {day} ({degrees})")

highest = max(temperatures)
print(f"Hottest day: {days[temperatures.index(highest)]}")
