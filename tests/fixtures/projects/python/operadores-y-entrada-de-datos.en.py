# check-stdin: "15750\n4\n"
total = int(input("Bill total: "))
people = int(input("People: "))
print()

tip = total * 10 // 100
with_tip = total + tip
share = with_tip // people
remainder = with_tip % people

print(f"Tip: ${tip}")
print(f"Total with tip: ${with_tip}")
print(f"Each person pays: ${share}")
print(f"Left to split: ${remainder}")
print(f"Exact split: {remainder == 0}")
