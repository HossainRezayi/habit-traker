/*
2. Habit Tracker ✅

Users can add habits (e.g., “Exercise”, “Read”, “Meditate”).

Track completion for each habit with a checkbox for today.

Show a progress bar (% habits completed today).

+----------------------+
| Habit Tracker        |
+----------------------+
| Add Habit: [______]  |
| [ Add ]              |
+----------------------+
| ☐ Exercise           |
| ☐ Read 20 pages      |
| ☐ Meditate 10 min    |
+----------------------+
Progress: ████ 40%
*/

const initialHabits = [
  {
    id: 1,
    name: "Exercise",
    isDone: false,
  },
  {
    id: 2,
    name: "Read 20 pages",
    isDone: false,
  },
  {
    id: 3,
    name: "Meditate 10 min",
    isDone: false,
  },
];

export default function App() {
  return (
    <div className="app">
      <Header />
      <AddHabit />
      <HabitList habits={initialHabits} />
    </div>
  );
}

function Header() {
  return <h1>Habit Traker </h1>;
}

function AddHabit() {
  return (
    <div className="add-habit">
      <label>Add Habit</label>
      <input type="text" />

      <button>Add</button>
    </div>
  );
}

function HabitList({ habits }) {
  return habits.map((habit) => <Habit habit={habit} />);
}

function Habit({ habit }) {
  return (
    <div>
      <p>
        {habit.isDone ? "✅" : "❎"} {habit.name}
      </p>
    </div>
  );
}
