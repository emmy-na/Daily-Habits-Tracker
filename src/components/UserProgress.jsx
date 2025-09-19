import React from "react";

export default function UserProgress({ progress }) {
  return (
<div
  className="w-full flex items-center rounded-full h-5 mb-3 relative overflow-hidden border border-black"
  style={{
    background: "rgba(255, 255, 255, 0.86)",
  }}
>

  <div
    className="bg-green-500 h-full rounded-full transition-all duration-500 ease-in-out"
    style={{
      width: `${progress}%`,
      background: "rgba(232, 168, 168, 0.89)",
    }}
  />


 <div
  className="absolute top-1/2 transform -translate-y-1/2 right-0 text-purple text-sm font-semibold flex items-center justify-center px-2 rounded-full"
  style={{
    background: "rgba(168, 153, 158, 0.85)",
    fontFamily: "'Jacquard 24', sans-serif",
    whiteSpace: "nowrap",
    fontWeight: 400, 
  }}
>
  {progress}%
</div>
</div>


  );
}
