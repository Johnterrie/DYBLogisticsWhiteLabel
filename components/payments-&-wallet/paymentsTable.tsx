"use client";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { LiaSlidersHSolid } from "react-icons/lia";
import Table from "../Table";
function PaymentsTable() {
  const [activeTab, setActiveTab] = useState("all"); // State to manage active tab
  const paymentsData = [
    {
      id: 1,
      createdAt: "2025-05-10",
      transactionID: "#JT-123-343",
      amount: "2,000,000",
      method: "Bank Transfer",
      status: "Successful",
    },
    {
      id: 2,
      createdAt: "2025-05-11",
      transactionID: "#JT-123-344",
      amount: "1,000,000",
      method: "Master Card",
      status: "Pending",
    },
    {
      id: 3,
      createdAt: "2025-05-12",
      transactionID: "#JT-123-345",
      amount: "1,500,000",
      method: "Wallet",
      status: "Failed",
    },
    {
      id: 4,
      createdAt: "2025-05-13",
      transactionID: "#JT-123-346",
      amount: "2,500,000",
      method: "Cash",
      status: "Failed",
    },
    {
      id: 5,
      createdAt: "2025-05-14",
      transactionID: "#JT-123-347",
      amount: "3,000,000",
      method: "Online Transfer",
      status: "Successful",
    },
    {
      id: 6,
      createdAt: "2025-05-15",
      transactionID: "#JT-123-348",
      amount: "1,200,000",
      method: "Bank Transfer",
      status: "Pending",
    },
    {
      id: 7,
      createdAt: "2025-05-16",
      transactionID: "#JT-123-349",
      amount: "800,000",
      method: "Master Card",
      status: "Failed",
    },
    {
      id: 8,
      createdAt: "2025-05-17",
      transactionID: "#JT-123-350",
      amount: "1,700,000",
      method: "Wallet",
      status: "Successful",
    },
    {
      id: 9,
      createdAt: "2025-05-18",
      transactionID: "#JT-123-351",
      amount: "2,200,000",
      method: "Cash",
      status: "Pending",
    },
    {
      id: 10,
      createdAt: "2025-05-19",
      transactionID: "#JT-123-352",
      amount: "1,900,000",
      method: "Online Transfer",
      status: "Failed",
    },
  ];
  const updatedPaymentsData = paymentsData.filter((payment) => {
    if (activeTab === "all") return true; // Show all payments
    if (activeTab === "successful") return payment.status === "Successful"; // Show only successful payments
    if (activeTab === "pending") return payment.status === "Pending"; // Show only pending payments
    if (activeTab === "failed") return payment.status === "Failed"; // Show only failed payments
    return false; // Default case, should not happen
  });
  return (
    <>
      <section className="w-full h-full">
        {/* tabs and Filters */}
        <div className="w-full flex items-center flex-col md:flex-row md:justify-between gap-3 md:gap-0">
          {/* tabs */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab("all")}
              className={`w-fit ${
                activeTab === "all"
                  ? "text-primary border-primary"
                  : "text-shade-gray/80 border-b-transparent"
              } cursor-pointer border-b-2 duration-150 ease-in-out text-sm whitespace-nowrap`}
            >
              All
            </button>
            <button
              onClick={() => setActiveTab("successful")}
              className={`w-fit ${
                activeTab === "successful"
                  ? "text-primary border-primary"
                  : "text-shade-gray/80 border-b-transparent"
              } cursor-pointer border-b-2 duration-150 ease-in-out text-sm whitespace-nowrap`}
            >
              Successful
            </button>
            <button
              onClick={() => setActiveTab("pending")}
              className={`w-fit ${
                activeTab === "pending"
                  ? "text-primary border-primary"
                  : "text-shade-gray/80 border-b-transparent"
              } cursor-pointer border-b-2 duration-150 ease-in-out text-sm whitespace-nowrap`}
            >
              Pending
            </button>
            <button
              onClick={() => setActiveTab("failed")}
              className={`w-fit ${
                activeTab === "failed"
                  ? "text-primary border-primary"
                  : "text-shade-gray/80 border-b-transparent"
              } cursor-pointer border-b-2 duration-150 ease-in-out text-sm whitespace-nowrap`}
            >
              Failed
            </button>
          </div>
          {/* end tabs */}

          {/* filters */}
          <div className="w-full md:w-fit flex items-center gap-3">
            {/* search Filter */}
            <div className="flex items-center">
              <label
                htmlFor="search"
                className="relative border p-2 border-gray-300 bg-background flex items-center rounded-md"
              >
                <CiSearch className="text-2xl text-gray-400" />
                <input
                  type="text"
                  placeholder="Search payments..."
                  className="w-full focus:outline-none bg-transparent px-2 py-1 text-sm"
                />
              </label>
            </div>
            {/* end search */}

            {/* other filters */}
            <div className="relative flex items-center">
              <button
                className="w-fit border border-gray-300 cursor-pointer px-2 py-3 flex items-center rounded-md 
              hover:bg-gray-100 transition duration-150 ease-in-out gap-1"
              >
                <LiaSlidersHSolid className="text-2xl" />
                <span className="font-semibold">Filter</span>
              </button>
            </div>
            {/* end other filters */}
          </div>
          {/* endFIlters */}
        </div>

        {/* table */}
        <div className="w-full flex flex-col gap-5 mt-5">
          <Table
            data={updatedPaymentsData}
            columnOrder={[
              "createdAt",
              "transactionID",
              "amount",
              "method",
              "status",
            ]}
            actions={true}
            type="payments"
          />
        </div>
      </section>
    </>
  );
}

export default PaymentsTable;
