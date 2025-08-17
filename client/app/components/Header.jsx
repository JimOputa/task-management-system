import BellNotification from "./svgs/BellNotification";

export default function Header() {
    return <>
    <div className="p-[21px_31px_21px_17px] flex items-center justify-between border-b-[2px] border-b-[#F4F4F4]">
        <div className="flex items-center gap-[17px]">
            <img src="/images/vzee-logo.png" alt="logo" className="w-[62px] h-[62px]" />
            <div className="flex flex-col">
                <span className="font-bold text-[14px]/[20px]">Vzee</span>
                <span className="text-[12px]/[18px]">Task Management System</span>
            </div>
        </div>

        <div className="flex items-center gap-[21px]">
            <BellNotification />
            <button className="font-bold text-[14px]/[21px] text-white bg-[#3D61FB] hover:bg-[#324FCF] p-[7.5px_20.5px] rounded-[10px] cursor-pointer">+ Create Task</button>
        </div>
    </div>
    </>
}