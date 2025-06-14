import { HiMiniWallet } from "react-icons/hi2";
import React from "react";

interface StatSCardProps {
  title: string;
  Icon?: React.ElementType;
  value: string | number;
  type?: string;
}
function StatsCard({ title, Icon, value, type }: StatSCardProps) {
  return (
    <>
      <div className="w-full max-w-[300px] h-fit border border-gray-400 rounded-sm py-5 px-3 flex flex-col items-center gap-3">
        <h2 className="font-semibold">{title}</h2>
        {Icon ? (
          <Icon />
        ) : (
          <>
            <HiMiniWallet className="text-green-600 text-2xl" />
          </>
        )}
        <p className="text-2xl md:text-3xl font-bold text-gray-800">
          {type === "money" && "₦"} {value}
        </p>
      </div>
    </>
  );
}

export default StatsCard;
