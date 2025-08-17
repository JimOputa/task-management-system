import { useContext, useEffect, useState } from "react";
import TaskTableFields from "./mini_components/TaskTableFields";
import TaskTableRecord from "./mini_components/TaskTableRecord";
import { SelectTaskContext } from "../context/SelectTaskContext";
import { apiUrl } from "../lib/constants";

export default function TaskListTable() {
  const { allTasks, setAllTasks, setSelectedRecords } =
    useContext(SelectTaskContext);

  useEffect(() => {
    async function retrieveAllTasks() {
      try {
        const response = await fetch(`${apiUrl}`);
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

    retrieveAllTasks();
  }, []);

  return (
    <div className="py-[34px_27px]">
      <TaskTableFields />
      {allTasks
        ? allTasks.map((item, index) => {
            return <TaskTableRecord taskObj={item} key={index} />;
          })
        : null}
    </div>
  );
}
