type Appointment =
  | { status: "waiting"; pet: string; record: string | number }
  | { status: "seen"; pet: string; record: string | number; cost: number }
  | { status: "cancelled"; pet: string; record: string | number; reason: string };

function codeOf(record: string | number): string {
  return typeof record === "string" ? record.toUpperCase() : record.toFixed(0).padStart(4, "0");
}

function detail(appointment: Appointment): string {
  switch (appointment.status) {
    case "waiting":
      return "waiting";
    case "seen":
      return `seen, $${appointment.cost}`;
    case "cancelled":
      return `cancelled: ${appointment.reason}`;
  }
}

const appointments: Appointment[] = [
  { status: "seen", pet: "Luna", record: 7, cost: 9000 },
  { status: "waiting", pet: "Rocco", record: "ab12" },
  { status: "cancelled", pet: "Mishi", record: 153, reason: "did not show up" },
  { status: "seen", pet: "Toby", record: "cd7", cost: 12500 },
];

let collected = 0;
for (const appointment of appointments) {
  console.log(`[${codeOf(appointment.record)}] ${appointment.pet} - ${detail(appointment)}`);
  if (appointment.status === "seen") {
    collected += appointment.cost;
  }
}

console.log(`Collected: $${collected}`);
