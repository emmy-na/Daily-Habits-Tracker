import React from "react";
import UserProgress from "./UserProgress";
import HabitItem from "./HabitItem";

export default function UserCard({
  user,
  habits,
  progress,
  handleCycleStatus,
  handleDeleteHabit,
}) {
  const userHabits = habits.filter((h) => h.userId === user.id);

  return (
    <div
  className="bg-white/52 flex-col p-4 rounded-2xl shadow-[8px_8px_8px_rgba(0,0,0,0.25)]"
  style={{
    border: "1px solid #0314FF",
  }}
>
  <h3
    className="mx-auto h-/6  rounded-3xl mb-2"
    style={{
      width: "70%",
      fontFamily:" 'Jacquard 24', sans-serif",
      fontSize: "24px",
      minHeight: "px",
      padding: "0.5rem",
      background:
        "linear-gradient(135deg, rgba(242,119,197,0.49) 0%, rgba(255,255,204,0.68) 50%, rgba(3,20,255,0.68) 100%)",
      textAlign: "center",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    {user.name}
  </h3>

      <UserProgress progress={progress} />

      <ul className="list-disc list-inside">
        {userHabits.map((habit) => (
          <HabitItem
            key={habit.id}
            habit={habit}
            handleCycleStatus={handleCycleStatus}
            handleDeleteHabit={handleDeleteHabit}
          />
        ))}
      </ul>
    </div>
  );
}
