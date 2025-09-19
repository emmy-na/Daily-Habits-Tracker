import React from "react";

const statusEmojis = {
  "in progress": "⏳",
  completed: "✅",
  "not completed": "❌",
};

export default function HabitItem({ habit, handleCycleStatus, handleDeleteHabit }) {
  const getHabitStyle = (status) => {
    if (status === "completed") return "text-gray-400 line-through";
    if (status === "not completed") return "text-gray-400 line-through decoration-red-500";
    return "";
  };

  return (
    <li className="mb-2 flex items-center justify-between gap-2">
      <span className={getHabitStyle(habit.completed)}>{habit.text}</span>

      <div className="flex items-center gap-2">
        <button
          className="text-2xl"
          onClick={() => handleCycleStatus(habit.id)}
          title="Click to change status"
        >
          {statusEmojis[habit.completed]}
        </button>
        <button
          className="text-2xl"
          onClick={() => handleDeleteHabit(habit.id)}
          title="Delete habit"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
