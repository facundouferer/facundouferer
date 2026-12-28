# check-stdin: "7\nnational\n"
weight = float(input("Weight in kg: "))
destination = input("Destination (local, national or abroad): ")
print()

if weight <= 0:
    print("Invalid weight")
else:
    if weight <= 1:
        base = 2000
    elif weight <= 5:
        base = 3500
    else:
        base = 6000

    match destination:
        case "local":
            total = base
        case "national":
            total = base * 2
        case "abroad":
            total = base * 5
        case _:
            total = None

    if total is None:
        print("Unknown destination")
    else:
        insurance = "free" if total >= 30000 else "charged"
        print(f"Base cost: ${base}")
        print(f"Total: ${total}")
        print(f"Insurance: {insurance}")
