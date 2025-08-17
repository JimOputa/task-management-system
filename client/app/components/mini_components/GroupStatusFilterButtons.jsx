import { useContext, useState } from "react";
import StatusFilterButton from "./StatusFilterButton";
import { SelectTaskContext } from "@/app/context/SelectTaskContext";
import { apiUrl } from "@/app/lib/constants";

export default function GroupStatusFilterButtons() {
  const [activeButton, setActiveButton] = useState(0);
  const {
    setAllTasks,
    setSelectAll,
    setSelectedRecords,
    setAllRecordsSelected,
  } = useContext(SelectTaskContext);

  async function retrieveTasks(filter) {
    try {
      setAllRecordsSelected(true);

      setSelectAll(false);

      const response = await fetch(
        `${apiUrl}/filter/${filter}`
      );
      const data = await response.json();
      setAllTasks(data);

      const selectBlock = {};
      data.map((item) => {
        selectBlock[item._id] = false;
      });

      setSelectedRecords(selectBlock);
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <div className="flex items-center gap-[14px]">
      <StatusFilterButton
        name="All"
        index={0}
        active={activeButton}
        setActive={setActiveButton}
        filterClick={retrieveTasks}
      />
      <StatusFilterButton
        name="Pending"
        index={1}
        active={activeButton}
        setActive={setActiveButton}
        filterClick={retrieveTasks}
      />
      <StatusFilterButton
        name="Done"
        index={2}
        active={activeButton}
        setActive={setActiveButton}
        filterClick={retrieveTasks}
      />
      <StatusFilterButton
        name="Incomplete"
        index={3}
        active={activeButton}
        setActive={setActiveButton}
        filterClick={retrieveTasks}
      />
    </div>
  );
}
