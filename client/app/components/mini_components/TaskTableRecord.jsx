import { formatDateToDDMMMYY } from "@/app/lib/functions";
import TaskMoreOptionsButton from "../svgs/TaskMoreOptionsButton";
import UncheckedTaskRadio from "../svgs/UncheckedTaskRadio";
import clsx from "clsx";
import { useState, useContext, useEffect } from "react";
import CheckedTaskRadio from "../svgs/CheckedTaskRadio";
import { SelectTaskContext } from "@/app/context/SelectTaskContext";

export default function TaskTableRecord({ taskObj }) {
  const [checked, setChecked] = useState(false);
  const {
    selectAll,
    setSelectAll,
    selectedRecords,
    setSelectedRecords,
    allRecordsSelected,
    setAllRecordsSelected,
  } = useContext(SelectTaskContext);

  const formattedStartDate = formatDateToDDMMMYY(taskObj.startDate);
  const formattedDueDate = formatDateToDDMMMYY(taskObj.dueDate);

  function handleSelectRecord() {
    const newSelectBlock = {
      ...selectedRecords,
      [taskObj._id]: !checked,
    };

    const allRecords = Object.values(newSelectBlock).every(
      (value) => value === true
    );

    if (allRecords) {
      setAllRecordsSelected(true);
      setSelectAll(true);
    } else {
      setAllRecordsSelected(false);
      setSelectAll(false);
    }

    setSelectedRecords(newSelectBlock);
    setChecked(!checked);
  }

  useEffect(() => {
    if (selectAll) {
      setChecked(selectAll);
    } else {
      if (allRecordsSelected) setChecked(selectAll);
    }
  }, [selectAll, allRecordsSelected]);

  return (
    <div
      className={clsx(
        "flex items-center py-[14.5px] border-b-[2px] border-b-[#F4F4F4]",
        { "bg-[#F5F7F9] hover:bg-[#F0F3FA]": checked },
        { "hover:bg-[#FAFBFC]": !checked }
      )}
      onClick={handleSelectRecord}
    >
      <div className="px-[9px_18px]">
        {checked ? <CheckedTaskRadio /> : <UncheckedTaskRadio />}
      </div>
      <div className="flex gap-[20px] grow">
        <span className="text-[16px]/[24px] py-[5.5px] font-bold grow">
          {taskObj.title}
        </span>
        <span className="text-[16px]/[24px] py-[5.5px] font-bold w-[142px] text-center text-[#ADAFB1]">
          {formattedStartDate}
        </span>
        <span className="text-[16px]/[24px] py-[5.5px] font-bold w-[143px] text-center">
          {formattedDueDate}
        </span>
        <span
          className={clsx(
            "text-[16px]/[24px] py-[5.5px] font-bold w-[145px] text-center rounded-[10px]",
            { "bg-[#EBEDFF] text-[#5276E5]": taskObj.priority === "High" },
            { "bg-[#E9FDFD] text-[#60C2D9]": taskObj.priority === "Medium" },
            { "bg-[#FDF1E7] text-[#CC8572]": taskObj.priority === "Low" }
          )}
        >
          {taskObj.priority}
        </span>
        <span
          className={clsx(
            "text-[16px]/[24px] py-[5.5px] font-bold w-[126px] text-center rounded-[10px]",
            { "bg-[#DBFFF3] text-[#7BC4AC]": taskObj.status === "Done" },
            { "bg-[#FFF7E1] text-[#F5BD50]": taskObj.status === "Pending" },
            { "bg-[#FFE1E1] text-[#E57373]": taskObj.status === "Incomplete" }
          )}
        >
          {taskObj.status}
        </span>
      </div>
      <div className="px-[15px]">
        <TaskMoreOptionsButton />
      </div>
    </div>
  );
}
