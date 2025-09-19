"use client";
import React from "react";
import { useState } from "react";
import { Button } from "./Button";
export function Input(props) {
  const { inputVal, inputChangeHandler } = props;
  return (
    <div>
      <input
        type="text"
        value={inputVal}
        onChange={inputChangeHandler}
        className="w-[345px] h-[38px] rounded-[6px] border-solid border-1 border-black py-2 px-4"
      />
    </div>
  );
}
