import React from "react";
import UserCard from "./UserCard";

export default function UserCardsContainer({
  users,
  habits,
  getUserProgress,
  handleCycleStatus,
  handleDeleteHabit,
}) {
  return (
    <div className="mt-6 grid grid-cols-3 gap-6 w-4/5">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          habits={habits}
          progress={getUserProgress(user.id)}
          handleCycleStatus={handleCycleStatus}
          handleDeleteHabit={handleDeleteHabit}
        />
      ))}
    </div>
  );
}
