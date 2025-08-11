import React from "react";

interface CustumButtonProps {
  label: string;
  onClick?: () => void;
}
const CustumButton: React.FC<CustumButtonProps> = ({ label, onClick }) => {
  return (
    <div>
      <button
        className="w-[270px] h-[48px] bg-primary text-white rounded-md hover:opacity-90 transition no-underline"
        onClick={onClick}
      >
        {label}
      </button>
    </div>
  );
};

export default CustumButton;
