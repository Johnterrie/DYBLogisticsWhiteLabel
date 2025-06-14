"use client";
import { MdOutlineFileUpload } from "react-icons/md";
import { GoPlus } from "react-icons/go";
import { useState } from "react";
import FundWallet from "./fundWallet";
function WalletHeader() {
  const [fundWallet, setFundWallet] = useState(false);
  return (
    <>
      <div className="w-full flex items-center justify-between">
        <h1 className="text-xl md:text-2xl font-bold">Payments & Wallet</h1>

        <div className="flex items-center gap-3">
          <button
            className="w-fit border border-primary cursor-pointer text-primary px-2 py-1 flex text-sm items-center rounded-sm
            hover:bg-primary/10 transition duration-150 ease-in-out text-center font-semibold"
          >
            <MdOutlineFileUpload className="text-xl" />
            <span className="hidden md:inline-block ml-2">Export</span>
          </button>

          <button
            onClick={() => setFundWallet(true)}
            className="w-fit border border-primary bg-primary cursor-pointer text-white px-4 md:px-6 py-1 flex text-sm
              items-center rounded-sm hover:bg-primary/90 transition duration-150 ease-in-out text-center font-semibold"
          >
            <GoPlus className="text-xl" />
            <span className="hidden md:inline-block ml-2">Fund Wallet</span>
          </button>
        </div>
      </div>

      {fundWallet && (
        <FundWallet
          handleCloseModal={(e) => {
            e.preventDefault();
            setFundWallet(false);
            console.log("clicked");
          }}
        />
      )}
    </>
  );
}

export default WalletHeader;
