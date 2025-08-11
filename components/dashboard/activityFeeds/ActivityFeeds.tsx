"use client";

import AddressSearchFilter from "@/app/../components/sections/addressSearchFilter/AddressSearchFilter";
import Feed from "@/components/dashboard/feed/Feed";
import React, { useState, useEffect } from "react";

const activityFeedData = [
  {
    shipmentId: "#JT-123-343",
    sender: "Mecury Paul",
    receiver: "Daniel Fatoyinbo",
    shipperDate: "06/02/2025",
    destination: "Oslo",
    weight: "15kg",
    status: "Pending",
    action: "view",
  },
  {
    shipmentId: "#JT-123-344",
    sender: "Mecury Paul",
    receiver: "Daniel Fatoyinbo",
    shipperDate: "06/02/2025",
    destination: "Lagos",
    weight: "15kg",
    status: "Cancelled",
    action: "View",
  },
  {
    shipmentId: "#JT-123-345",
    sender: "Mecury Paul",
    receiver: "Daniel Fatoyinbo",
    shipperDate: "06/02/2025",
    destination: "Lagos",
    weight: "15kg",
    status: "Delivered",
    action: "View",
  },
  {
    shipmentId: "#JT-123-346",
    sender: "Mecury Paul",
    receiver: "Daniel Fatoyinbo",
    shipperDate: "06/02/2025",
    destination: "Tokyo",
    weight: "15kg",
    status: "In Transit",
    action: "Track",
  },
];

const ActivityFeed: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterEnabled, setFilterEnabled] = useState(false);
  const [feedData, setFeedData] = useState(activityFeedData); // Use static data by default
  const [loading, setLoading] = useState(false); // No need to show loading spinner initially

  const handleToggleFilter = () => {
    setFilterEnabled(!filterEnabled);
  };

  // Optional: future dynamic API fetch
  useEffect(() => {
    const fetchActivityFeed = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/all-shipments"); // Only works if route exists
        const data = await res.json();
        setFeedData(data); // Replace static with API response
      } catch (err) {
        console.warn("Using static data as fallback due to API error.");
      } finally {
        setLoading(false);
      }
    };

    // this line will be uncommented when it is ready for live data:
    // fetchActivityFeed();
  }, []);

  const filteredData = feedData.filter((item: any) => {
    const matchesSearch = item.sender
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter = !filterEnabled || /^[a-mA-M]/.test(item.sender);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-2 mb-6">
        <h3 className="text-gray-700 text-2xl font-semibold pt-8 ml-4">
          Activity Feed
        </h3>

        <div className="w-full lg:w-auto">
          <AddressSearchFilter
            onSearch={setSearchTerm}
            onToggleFilter={handleToggleFilter}
            filterEnabled={filterEnabled}
          />

          {filterEnabled && (
            <div className="mt-4 bg-gray-100 p-4 rounded shadow w-full">
              <p className="text-sm text-gray-600">
                Filter: Showing names starting with A–M
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="w-full mx-auto">
        <div className="min-h-[168px]">
          {loading ? (
            <p className="text-gray-500 text-center">
              Loading activity feed...
            </p>
          ) : (
            <Feed data={filteredData} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;
