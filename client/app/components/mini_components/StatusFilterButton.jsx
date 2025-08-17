import clsx from "clsx";

export default function StatusFilterButton({
  name,
  index,
  active,
  setActive,
  filterClick,
}) {
  return (
    <button
      onClick={() => {
        setActive(index);
        active != index ? filterClick(name.toLowerCase()) : null;
      }}
      className={clsx(
        "w-[101px] h-[28px] outline-[2px] outline-[#F4F4F4] rounded-[10px] flex items-center justify-center text-[14px]/[21px] font-medium cursor-pointer",
        {
          "bg-[#3D61FB] hover:bg-[#324FCF] active:bg-[#3D61FB] text-white":
            active == index,
          "text-[#ADAFB1] hover:bg-[#F5F7F9]": active != index,
        }
      )}
    >
      {name}
    </button>
  );
}
