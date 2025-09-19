import React from "react";
export function Button({ isPrimary, children, givenFunction }) {
  return (
    <div>
      <button
        onClick={givenFunction}
        className={`py-1 px-3 rounded-[6px]  cursor-pointer ${
          isPrimary
            ? "bg-[#F3F4F6] text-[#000000]"
            : "bg-[#3C82F6] text-[#F9F9F9]"
        }`}
      >
        {children}
      </button>
    </div>
  );
}
