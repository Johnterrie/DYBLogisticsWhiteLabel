"use client";
import ShipmentFeed from "@/components/shipment/shipmentFeed/ShipmentFeed";
import React from "react";
import { CiExport } from "react-icons/ci";

type Props = {
  onAddShipment?: () => void;
  onExport?: () => void;
};

const AllShipment: React.FC<Props> = ({ onAddShipment, onExport }) => {
  return (
    <div className="py-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        {/* Title */}
        <h1 className="text-2xl font-bold text-[#333333]">Shipments</h1>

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

          {/* Add Shipment Button */}
          <button
            onClick={onAddShipment}
            className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 text-sm transition-colors"
          >
            + Add new shipment
          </button>
        </div>
      </div>

      <div>
        <ShipmentFeed />
      </div>
    </div>
  );
};

export default AllShipment;
