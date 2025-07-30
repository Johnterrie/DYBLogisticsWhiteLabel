"use client";
import React, { useState, useEffect } from "react";
import { PiCardholderFill } from "react-icons/pi";

const AccountSummary = () => {
  const [accountSummary, setAccountSummary] = useState({
    balance: 2000000,
    pending: 1000000,
  });

  interface AccountSummaryData {
    balance: number;
    pending: number;
  }

  const formatCurrency = (amount: number): string =>
    `₦${amount.toLocaleString("en-NG", { minimumFractionDigits: 0 })}`;

  useEffect(() => {
    // const fetchAccountSummary = async () => {
    //   try {
    //     const response = await fetch("/api/account-summary");
    //     const data = await response.json();
    //     setAccountSummary(data);
    //   } catch (error) {
    //     console.error("Failed to fetch account summary:", error);
    //   }
    // };
    // fetchAccountSummary();
  }, []);
  return (
    <section className="w-full h-auto">
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-6">
        Account Summary
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 max-w-full md:max-w-4xl">
        {/* Account Balance */}
        <div className="bg-white shadow-md p-6 hover:shadow-lg transition border border-[#BDBDBD]">
          <h3 className="text-base sm:text-lg font-medium text-gray-600 mb-4">
            Account Balance
          </h3>
          <div className="flex items-center gap-3 text-xl sm:text-2xl font-bold text-gray-800">
            <PiCardholderFill className="text-[#28A745] text-2xl" />
            <span>{formatCurrency(accountSummary.balance)}</span>
          </div>
        </div>

        {/* Pending Withdrawal */}
        <div className="bg-white shadow-md p-6 hover:shadow-lg transition border border-[#BDBDBD]">
          <h3 className="text-base sm:text-lg font-medium text-gray-600 mb-4">
            Pending Withdrawal
          </h3>
          <div className="flex items-center gap-3 text-xl sm:text-2xl font-bold text-gray-800">
            <PiCardholderFill className="text-[#28A745] text-2xl" />
            <span>{formatCurrency(accountSummary.pending)}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccountSummary;
