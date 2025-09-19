"use client";
import { useState } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { ListElements } from "@/components/ListElements";

export default function Home() {
  const [lists, setLists] = useState([]);
  const [inputVal, setInputVal] = useState("");
  const [filterType, setFilterType] = useState("");
  const inputChangeHandler = (e) => {
    setInputVal(e.target.value);
  };
  const addHandler = () => {
    console.log();
    setLists([
      ...lists,
      { input: inputVal, id: Math.random(), checked: false },
    ]);
    setInputVal("");
    console.log(lists);
  };
  const completed = (id) => {
    console.log(id);
    const newlist = lists.map((el) => {
      if (el.id == id) el.checked = !el.checked;
      return el;
    });
    setLists(newlist);
  };

  // const clickHandler = () => {
  //   // setDisplayText(inputVal);
  //   setLists([...lists, { inputVal: inputVal, checked: false }]);
  //   console.log("working");
  //   setInputVal("");
  // };

  const handleDelete = (index) => {
    const filterredArray = lists.filter((list) => {
      return list.id !== index;
    });
    setLists(filterredArray);
  };
  console.log(lists);
  const showCompleted = () => {
    setFilterType("Completed");
  };
  const showActive = () => {
    setFilterType("Active");
  };
  const showAll = () => {
    setFilterType("All");
  };
  let filterredList = lists.filter((el) => {
    if (filterType == "All") {
      return true;
    } else if (filterType == "Active") {
      return !el.checked;
    } else if (filterType == "Completed") {
      return el.checked;
    }
  });
  return (
    <div className="p-10 ">
      <div className="w-fit h-fit flex flex-col py-6 px-4 rounded-[0px] border-solid border-1 border-black gap-5">
        <h1 className="text-[#000000] text-center text-[20px] font-black">
          To-Do list
        </h1>
        <div className="flex gap-[16px] items-center">
          <Input inputVal={inputVal} inputChangeHandler={inputChangeHandler} />
          <div>
            <Button isPrimary={true} givenFunction={addHandler}>
              Add
            </Button>
          </div>
        </div>
        <div className="flex gap-[12px]">
          <Button givenFunction={showAll} isPrimary={true}>
            All
          </Button>
          <Button givenFunction={showActive} isPrimary={false}>
            Active
          </Button>
          <Button givenFunction={showCompleted} isPrimary={false}>
            Completed
          </Button>
        </div>
        {filterredList.map((todo) => {
          return (
            <ListElements
              handleDelete={handleDelete}
              key={todo.id}
              todo={todo}
              completed={completed}
            />
          );
        })}
      </div>
    </div>
  );
}
