"use client";
import React from "react";
import { CiExport } from "react-icons/ci";

type Props = {
  onAddAddress: () => void;
  onExport: () => void;
};

const AddressBookHeader: React.FC<Props> = ({ onAddAddress, onExport }) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      {/* Title */}
      <h1 className="text-2xl font-bold">Address Book</h1>

      {/* Buttons */}
      <div className="flex flex-wrap gap-3">
        {/* Export Button */}
        <div className="flex justify-around gap-0.5 border border-primary border-0.5 w-[97px] h-[40px]">
          <CiExport
            onClick={onExport}
            className="text-primary text-center mt-3 ml-1 cursor-pointer"
          />
          <button
            onClick={onExport}
            className="text-md text-center px-2 text-primary"
          >
            Export
          </button>
        </div>

        {/* Add Address Button */}
        <button
          onClick={onAddAddress}
          className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 text-sm transition-colors"
        >
          + Add Address
        </button>
      </div>
    </div>
  );
};

export default AddressBookHeader;
