import CustumButton from "@/components/dashboard/reuseableButton/CustomButton";
import React from "react";

const ButtonGroup: React.FC = () => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <CustumButton label="Book Shipment" />
      <CustumButton label="Track Shipment" />
      <CustumButton label="Fund Wallet" />
      <CustumButton label="Access Rate Calculator" />
    </div>
  );
};

export default ButtonGroup;
