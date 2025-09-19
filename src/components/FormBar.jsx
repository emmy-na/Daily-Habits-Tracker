import React, { useState } from "react";

export default function FormBar({
  input,
  setInput,
  selectedUser,
  setSelectedUser,
  handleAddHabit,
  users,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="w-4/5 flex gap-4 h-15 bg-transparent items-center">
      <input
        style={{
          fontFamily: "'Jacquard 24', sans-serif",
          fontSize: "20px",
        }}
        className="input w-8/10 h-full bg-white/40 shadow-lg p-2 rounded-lg"
        type="text"
        placeholder="Nouvelle routine"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        className="h-full w-1/10 rounded-lg shadow-lg"
        style={{
          backgroundColor: "#FFFEFB",
          fontFamily: "'Jacquard 24', sans-serif",
          fontSize: "20px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        }}
        onClick={handleAddHabit}
      >
        Ajouter
      </button>

      <div className="relative flex items-center">
        <div
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className={`flex items-center justify-center min-h-15 border-none rounded-lg shadow cursor-pointer ${
            selectedUser ? "bg-transparent" : "bg-white/40"
          }`}
        >
          {selectedUser ? (
            <img
              src={selectedUser.imageProfile}
              alt={selectedUser.name}
              className="w-12 h-12 rounded-full object-cover border-[3px] border-[#33346599] shadow-lg"
            />
          ) : (
            <span className="text-gray-500">Utilisateur</span>
          )}
        </div>

        {dropdownOpen && (
          <div className="absolute mt-1 w-fit bg-white shadow-lg rounded-lg max-h-40 overflow-y-auto z-10">
            {users.map((user) => (
              <div
                key={user.id}
                className="whitespace-nowrap px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => {
                  setSelectedUser(user);
                  setDropdownOpen(false);
                }}
              >
                {user.fullname}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
