import React, { useState, useEffect } from "react";
import FormBar from "./components/FormBar";
import GroupProgress from "./components/GroupProgress";
import UserCardsContainer from "./components/UserCardsContainer";

const users = [
  { id: 1, fullname: "Ali BenErraji", name: "Ali", imageProfile: "/ali.jpg" },
  { id: 2, fullname: "Jamila Attiyani", name: "Jamila", imageProfile: "/jamila.jpg" },
  { id: 3, fullname: "Ahmed Moumni", name: "Ahmed", imageProfile: "/ahmed.jpg" },
];

const statuses = ["in progress", "completed", "not completed"];

export default function App() {
  const [input, setInput] = useState("");


  const [selectedUser, setSelectedUser] = useState(() => {
    try {
      const raw = localStorage.getItem("selectedUser");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error("Failed to parse selectedUser from localStorage", e);
      return null;
    }
  });

  const [habits, setHabits] = useState(() => {
    try {
      const raw = localStorage.getItem("habits");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error("Failed to parse habits from localStorage", e);
      return [];
    }
  });


  useEffect(() => {
    try {
      localStorage.setItem("habits", JSON.stringify(habits));
      console.log("📦 Habits saved:", habits);
    } catch (e) {
      console.error("Failed to save habits to localStorage", e);
    }
  }, [habits]);

 
  useEffect(() => {
    try {
      localStorage.setItem("selectedUser", JSON.stringify(selectedUser));
      console.log("👤 Selected User saved:", selectedUser);
    } catch (e) {
      console.error("Failed to save selectedUser to localStorage", e);
    }
  }, [selectedUser]);


  const handleAddHabit = () => {
    if (!input.trim() || !selectedUser) return;

    const newHabit = {
      id: Date.now(),
      text: input,
      completed: "in progress",
      userId: selectedUser.id,
    };

    setHabits((prev) => [...prev, newHabit]);
    setInput("");
  };

  const handleCycleStatus = (habitId) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id === habitId) {
          const currentIndex = statuses.indexOf(h.completed);
          const nextIndex = (currentIndex + 1) % statuses.length;
          return { ...h, completed: statuses[nextIndex] };
        }
        return h;
      })
    );
  };

  const handleDeleteHabit = (habitId) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
  };

  const getUserProgress = (userId) => {
    const userHabits = habits.filter((h) => h.userId === userId);
    if (userHabits.length === 0) return 0;
    const completedCount = userHabits.filter((h) => h.completed === "completed").length;
    return Math.round((completedCount / userHabits.length) * 100);
  };



  const getGroupProgress = () => {
  if (habits.length === 0) return 0;

  const completed = habits.filter((h) => h.completed === "completed").length;
  return Math.round((completed / habits.length) * 100);
};


  return (
    <div
      className="flex h-screen flex-col justify-center items-center p-6 
      [background:linear-gradient(135deg,#0314FF_0%,#FDF4D9_49%,#F277C5_100%)]"
    >
      <section className="w-4/5 text-center text-2xl font-bold mb-4 bg-white/40 rounded-lg p-2">
        <h1 className="text-3xl text-center"
        style={{
      fontFamily: "Island Moments, sans-serif",
      fontSize: "40px",
       fontWeight: 500, 
    }}>Daily Habit Tracker</h1>
      </section>

      <FormBar
        input={input}
        setInput={setInput}
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
        handleAddHabit={handleAddHabit}
        users={users}
      />

      <GroupProgress progress={getGroupProgress()} />

      <UserCardsContainer
        users={users}
        habits={habits}
        getUserProgress={getUserProgress}
        handleCycleStatus={handleCycleStatus}
        handleDeleteHabit={handleDeleteHabit}
      />
    </div>
  );
}
