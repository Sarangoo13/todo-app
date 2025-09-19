"use client";
import React, { useState } from "react";

export const ListElements = (props) => {
  const { todo, handleDelete, completed } = props;
  return (
    <div className="w-[345px] h-[62px] bg-[#F9FAFB] flex p-4 place-content-between items-center">
      <div className="flex gap-2.5">
        <input
          type="checkbox"
          checked={todo.checked}
          onChange={() => {
            completed(todo.id);
          }}
        />
        <p
          className={`
          ${todo.checked ? "text-[red]" : ""}
          `}
        >
          {" "}
          {todo.input}{" "}
        </p>
      </div>
      <button
        onClick={() => {
          handleDelete(todo.id);
        }}
        className="py-1 px-3 rounded-[6px] bg-[#FEF2F2] text-[#EF4444]"
      >
        Delete
      </button>
    </div>
  );
};
