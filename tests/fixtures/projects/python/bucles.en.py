# check-stdin: "8\n4\n15\n10\n6\n-1\n"
count = 0
total = 0
passed = 0
highest = 0

while True:
    grade = int(input("Grade (-1 to finish): "))
    if grade == -1:
        break
    if grade < 1 or grade > 10:
        print("Grade out of range")
        continue
    count += 1
    total += grade
    if grade >= 6:
        passed += 1
    if grade > highest:
        highest = grade

print()
if count == 0:
    print("No grades")
else:
    print(f"Valid grades: {count}")
    print(f"Average: {total / count:.2f}")
    print(f"Passed: {passed}")
    print(f"Highest grade: {highest}")
    for i in range(count):
        print("*", end="")
    print()
