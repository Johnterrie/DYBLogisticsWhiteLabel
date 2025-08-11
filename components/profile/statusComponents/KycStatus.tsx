"use client";
import React from "react";

type KycStatusType = "approved" | "pending" | "verified";

interface KycStatusProps {
  status: KycStatusType;
  activeTab?: "profile" | "kyc";
}

const KycStatus: React.FC<KycStatusProps> = ({
  status,
  activeTab = "profile",
}) => {
  const getStatusConfig = (status: KycStatusType) => {
    switch (status) {
      case "approved":
        return {
          label: "Approved",
          bgColor: "bg-[#28A745]",
          textColor: "text-white",
        };
      case "pending":
        return {
          label: "Pending",
          bgColor: "bg-[#FFC107]",
          textColor: "text-white",
        };
      case "verified":
        return {
          label: "Approved",
          bgColor: "bg-[#28A745]",
          textColor: "text-white",
        };
      default:
        return {
          label: "Unknown",
          bgColor: "bg-gray-500",
          textColor: "text-white",
        };
    }
  };

  const statusConfig = getStatusConfig(status);

  return (
    <div className="">
      <div className="sm:px-2">
        <h1 className="text-2xl text-[#737373] font-semibold py-6">
          Profile & KYC
        </h1>
      </div>
      <div className="flex flex-col md:flex-row md:justify-between">
        {/* Left Section */}
        <div className="flex gap-4 py-4">
          <h3
            className={`${
              activeTab === "profile"
                ? "text-primary underline"
                : "text-[#C5C5C5]"
            } text-lg cursor-pointer`}
          >
            Profile
          </h3>
          <h3
            className={`${
              activeTab === "kyc" ? "text-primary underline" : "text-[#C5C5C5]"
            } text-lg cursor-pointer`}
          >
            Know Your Customer
          </h3>
        </div>

        {/* Right Section */}
        <div className="flex gap-2 py-4 w-full md:w-auto md:mr-28">
          <div className="h-[39px] bg-white border border-gray-300">
            <h3 className="text-[#222222] text-md py-1 px-1">Status</h3>
          </div>
          <div className={`h-[39px] ${statusConfig.bgColor}`}>
            <h3 className={`text-md ${statusConfig.textColor} py-1 px-2`}>
              {statusConfig.label}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KycStatus;
