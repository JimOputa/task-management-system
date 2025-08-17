import MyTaskListIcon from "./svgs/MyTaskListIcon";

export default function Sidebar() {
    return <div className="w-[240px] flex flex-col justify-between">
        <div className="p-[46px_15px_0px_17px]">
            <div>
                <span className="text-[16px]/[24px] font-bold text-[#ADAFB1]">Menu</span>
                <div className="pt-[28px]">
                    <div className="flex items-center p-[8.5px_17px] gap-[11px] bg-[#F5F7F9] hover:bg-[#F5F7F9] rounded-[10px] cursor-pointer">
                        <MyTaskListIcon />
                    <span className="text-[16px]/[24px] font-bold">My Task List</span>
                    </div>
                </div>
            </div>
        </div>
        <div className="py-[13px] mx-[9px] border-t-[2px] border-t-[#F4F4F4] flex gap-[9px] items-center">
            <img src="/images/profile_img.png" alt="profile picture" className="w-[48px] h-[48px] rounded-[50px]" />
            <div className="flex flex-col gap-[2px]">
                <span className="text-[9px]/[14px] font-semibold">ACCOUNT NAME</span>
                <span className="text-[8px]/[12px]">EMAILADDRESS@GMAIL.COM</span>
            </div>
        </div>
    </div>
}