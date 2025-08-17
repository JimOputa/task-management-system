import SearchIcon from "../svgs/SearchIcon";

export default function TaskListSearchBar() {
  return (
    <form className="flex items-center">
      <input
        type="text"
        placeholder="Search here..."
        className="border-[2px] border-r-0 border-[#F4F4F4] outline-0 rounded-l-[10px] p-[9px_28px] placeholder-[#ADAFB1] w-[365px] text-[14px]/[21px] font-medium"
      />
      <button className="bg-[#3D61FB] hover:bg-[#324FCF] cursor-pointer p-[10.6px_18px] outline-0 rounded-r-[10px]">
        <SearchIcon />
      </button>
    </form>
  );
}
