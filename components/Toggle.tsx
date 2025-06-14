// components/ui/Toggle.tsx
import React from "react";

interface ToggleProps {
  checked: boolean;
  onChange: () => void;
}

const Toggle: React.FC<ToggleProps> = ({ checked, onChange }) => {
  return (
    <label className="relative inline-block w-[50px] md:w-[60px] h-[20px] md:h-[30px]">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onChange()}
        className="opacity-0 w-0 h-0 peer"
      />
      <span className="absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-[#BDBDBD] rounded-full transition-all duration-300 peer-checked:bg-primary"></span>
      <span className="absolute left-0 h-[20px] w-[20px]  md:h-[30px] md:w-[30px] bg-[#333333] peer-checked:bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-[32px]"></span>
    </label>
  );
};

export default Toggle;
