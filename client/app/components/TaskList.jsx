"use client";
import { useState } from "react";
import { SelectTaskContext } from "../context/SelectTaskContext";
import GroupStatusFilterButtons from "./mini_components/GroupStatusFilterButtons";
import TaskListSearchBar from "./mini_components/TaskListSearchBar";
import TaskListTable from "./TaskListTable";

export default function TaskList() {
  const [allTasks, setAllTasks] = useState(null);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedRecords, setSelectedRecords] = useState(null);
  const [allRecordsSelected, setAllRecordsSelected] = useState(false);

  function handleSelectAll() {
    const newSelectBlock = {
      ...selectedRecords,
    };

    for (let key in newSelectBlock) {
      selectAll === true
        ? (newSelectBlock[key] = false)
        : (newSelectBlock[key] = true);
    }
    setSelectedRecords(newSelectBlock);
    if (!selectAll) setAllRecordsSelected(true);
    setSelectAll(!selectAll);
  }
  return (
    <SelectTaskContext
      value={{
        allTasks,
        setAllTasks,
        selectAll,
        setSelectAll,
        selectedRecords,
        setSelectedRecords,
        allRecordsSelected,
        setAllRecordsSelected,
      }}
    >
      <div className="border-l-[2px] border-l-[#F4F4F4] grow p-[26px_32px]">
        <div className="outline-[2px] outline-[#F4F4F4] rounded-[10px] h-full p-[33px_27px_24px]">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-[9px]">
              <span className="text-[20px]/[30px] font-bold">
                YOUR TASK LIST
              </span>
              <GroupStatusFilterButtons />
            </div>
            <TaskListSearchBar />
          </div>
          <TaskListTable />
          <div>
            <div className="flex gap-[21px]">
              <button
                onClick={handleSelectAll}
                className="text-[14px]/[21px] text-white bg-[#3D61FB] hover:bg-[#324FCF] active:bg-[#3D61FB] cursor-pointer rounded-[10px] py-[3.5px] w-[104.4px]"
              >
                {selectAll ? "Deselect all" : "Select all"}
              </button>

              {/* Turn to component */}
              <button className="text-[14px]/[21px] text-[#ADAFB1] bg-[#F5F7F9] rounded-[10px] py-[3.5px] w-[143px]">
                Mark as pending
              </button>
            </div>
            <div></div>
          </div>
        </div>
      </div>
    </SelectTaskContext>
  );
}
