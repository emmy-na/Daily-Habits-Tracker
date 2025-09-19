import React from "react";

export default function GroupProgress({ progress }) {
  return (
    <div className="w-4/5 flex gap-4 m-4 mb-15">
      <div className="w-full bg-gray-300 rounded-full h-6 relative border border-black"
        style={{
    background: "rgba(255, 255, 255, 0.86)",
  }}>

          <div
            className="bg-green-500 h-full rounded-full transition-all duration-500 ease-in-out"
            style={{
              width: `${progress}%`,
              background: "rgba(31, 16, 239, 0.76)",
            }}
          />
        <div
          className="absolute h-full top-1/2 transform -translate-y-1/2 right-0 text-purple text-sm font-semibold flex items-center justify-center px-2 rounded-full"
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
    </div>
  );
}
