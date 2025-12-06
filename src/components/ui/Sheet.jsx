// src/components/ui/Sheet.jsx
import React, { useState } from "react";

export const Sheet = ({ children }) => {
  return <div>{children}</div>;
};

export const SheetTrigger = ({ children, onClick }) => {
  return (
    <button onClick={onClick} className="md:hidden">
      {children}
    </button>
  );
};

export const SheetContent = ({ open, onClose, children }) => {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="p-4 flex justify-end">
        <button onClick={onClose} className="text-gray-700 font-bold">
          X
        </button>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
};
