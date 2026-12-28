interface Contact {
  id: number;
  name: string;
  phone: string;
  group: "family" | "work";
}

type NewContact = Omit<Contact, "id">;
type Changes = Partial<NewContact>;
type Summary = Pick<Contact, "name" | "phone">;

const titles = {
  family: "Family",
  work: "Work",
} satisfies Record<Contact["group"], string>;

function create(data: NewContact, id: number): Contact {
  return { id, ...data };
}

function edit(contact: Contact, changes: Changes): Contact {
  return { ...contact, ...changes };
}

function summarize({ name, phone }: Contact): Summary {
  return { name, phone };
}

const contacts: Contact[] = [
  create({ name: "Ana", phone: "555-0101", group: "family" }, 1),
  create({ name: "Beto", phone: "555-0202", group: "work" }, 2),
  create({ name: "Carla", phone: "555-0303", group: "work" }, 3),
];

const updated = contacts.map((c) => (c.id === 2 ? edit(c, { phone: "555-0999" }) : c));
const count: Record<Contact["group"], number> = { family: 0, work: 0 };

for (const contact of updated) {
  count[contact.group] += 1;
  console.log(summarize(contact));
}

console.log(`${titles.family}: ${count.family}`);
console.log(`${titles.work}: ${count.work}`);
