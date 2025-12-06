// src/components/ui/Button.jsx
import React from "react";

export const Button = ({ children, onClick, className }) => {
  return (
    <button
      onClick={onClick}
      className={`bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 transition ${className}`}
    >
      {children}
    </button>
  );
};
