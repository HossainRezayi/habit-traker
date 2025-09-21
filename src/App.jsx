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

import { useState } from "react";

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
  const [habits, setHabits] = useState(initialHabits);

  function onAddHabit(habit) {
    setHabits([...habits, habit]);
  }

  function handleClick(id) {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, isDone: !habit.isDone } : habit
      )
    );
  }

  function Calculate({ habits }) {
    var cal = 0;
    habits.map((habit) => habit.isDone && cal++);

    const bar = "█".repeat(parseInt((cal * 100) / habits.length) / 10);

    return (
      <p className="calculate">
        Progress: {bar} {parseInt((cal * 100) / habits.length)}%
      </p>
    );
  }

  return (
    <div className="app">
      <Header />
      <AddHabit onAddHabit={onAddHabit} />
      <HabitList habits={habits} handleClick={handleClick} />
      <Calculate habits={habits} />
    </div>
  );
}

function Header() {
  return <h1>Habit Traker </h1>;
}

function AddHabit({ onAddHabit }) {
  const [habitName, setHabitName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newHabit = {
      id: crypto.randomUUID(),
      name: habitName,
      isDone: false,
    };

    onAddHabit(newHabit);
    setHabitName("");
  }

  return (
    <form className="add-habit" onSubmit={handleSubmit}>
      <label>Add Habit</label>
      <input
        type="text"
        value={habitName}
        onChange={(e) => setHabitName(e.target.value)}
      />

      <button>Add</button>
    </form>
  );
}

function HabitList({ habits, handleClick }) {
  return habits.map((habit) => (
    <Habit habit={habit} handleClick={handleClick} key={habit.id} />
  ));
}

function Habit({ habit, handleClick }) {
  return (
    <div onClick={() => handleClick(habit.id)}>
      <p>
        {habit.isDone ? "✅" : "❎"} {habit.name}
      </p>
    </div>
  );
}
