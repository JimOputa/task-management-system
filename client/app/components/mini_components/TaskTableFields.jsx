import TaskTableFieldName from "./TaskTableFieldName";

export default function TaskTableFields() {
  return (
    <div className="flex gap-[20px] p-[0px_58px_10px_54px] border-b-[2px] border-b-[#F4F4F4]">
      <TaskTableFieldName utilityClasses="grow" name="Name"/>
      <TaskTableFieldName utilityClasses="w-[142px] text-center" name="Start Date"/>
      <TaskTableFieldName utilityClasses="w-[143px] text-center" name="Due Date"/>
      <TaskTableFieldName utilityClasses="w-[145px] text-center" name="Priority"/>
      <TaskTableFieldName utilityClasses="w-[126px] text-center" name="Status"/>
    </div>
  );
}
