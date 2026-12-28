const POINTS = { won: 3, drawn: 1, lost: 0 } as const;
type Outcome = "won" | "drawn" | "lost";
type Row = [team: string, points: number];

function addPoints(outcomes: readonly Outcome[]): number {
  return outcomes.reduce((total, o) => total + POINTS[o], 0);
}

const season: [string, Outcome[]][] = [
  ["Pumas", ["won", "lost", "drawn"]],
  ["Hawks", ["won", "won", "drawn"]],
  ["Wolves", ["lost", "lost", "won"]],
  ["Foxes", ["drawn", "won", "won"]],
];

const rows: Row[] = season.map(([team, outcomes]) => [team, addPoints(outcomes)]);
const table = rows.toSorted((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

let position = 1;
for (const [team, points] of table) {
  console.log(`${position}. ${team}: ${points} pts`);
  position++;
}

console.log(`First team registered: ${rows[0]?.[0] ?? "none"}`);
