"use client";

import { useState } from "react";

export default function Toggle({ initial = false, onChange }) {
  const [enabled, setEnabled] = useState(initial);

  const handleToggle = () => {
    setEnabled(!enabled);
    if (onChange) onChange(!enabled);
  };

  return (
    <button
      onClick={handleToggle}
      className={`w-14 h-8 flex items-center rounded-full p-1 duration-300 ${
        enabled ? "bg-black" : "bg-black"
      }`}
    >
      <div
        className={`bg-white w-6 h-6 rounded-full shadow-md transform duration-300 ${
          enabled ? "translate-x-6" : ""
        }`}
      ></div>
    </button>
  );
}
