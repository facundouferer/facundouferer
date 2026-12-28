raw = [
    "  anna SMITH ; ANNA@MAIL.COM ",
    "luke brown;luke@mail.com",
    "   ",
    "sol  reed ; sol.mail.com",
]


def clean(line):
    name, email = line.split(";")
    return " ".join(name.split()).title(), email.strip().lower()


contacts = [clean(line) for line in raw if line.strip()]
valid = {name: email for name, email in contacts if "@" in email}

for name, email in valid.items():
    print(f"{name:<12}|{email}")

initials = ["".join(part[0] for part in name.split()) for name in valid]
print(f"Initials: {', '.join(initials)}")
print(f"Discarded: {len(raw) - len(valid)}")
print(f"All from mail.com: {all(e.endswith('@mail.com') for e in valid.values())}")
