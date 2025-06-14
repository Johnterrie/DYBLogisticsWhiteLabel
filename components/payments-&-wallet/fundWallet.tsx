"use client";
import { FaRegCircle } from "react-icons/fa";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { FaCcMastercard } from "react-icons/fa";
import { AiFillBank } from "react-icons/ai";
import { GoPlus } from "react-icons/go";
import Image from "next/image";
import { useState } from "react";

interface FundWalletProps {
  handleCloseModal: (e: React.FormEvent<HTMLFormElement>) => void;
}
function FundWallet({ handleCloseModal }: FundWalletProps) {
  const [method, setMethod] = useState("card");

  return (
    <>
      {/* background */}
      <section className="p-5 bg-black/50 fixed inset-0 w-screen h-screen overflow-hidden z-[50] flex flex-col items-center justify center">
        {/* modal */}
        <div className="w-[90%] mx-auto md:w-1/3 bg-background flex flex-col gap-5 p-5 h-fit rounded-md">
          {/* header */}
          <h1 className="text-xl md:text-2xl text-center">Fund Wallet</h1>

          {/* form */}
          <form
            onSubmit={(e) => handleCloseModal(e)}
            className="flex flex-col gap-3"
          >
            {/* payment method */}
            <div className="flex flex-col gap-2">
              <label htmlFor="methods">Select a Payment Method</label>
              {/* debit card */}
              <div
                onClick={() => setMethod("card")}
                id="methods"
                className={`w-full flex items-center justify-between border 
                    rounded-md p-2 transition-all duration-300 ease-in-out cursor-pointer ${
                      method === "card" ? "border-primary" : "border-gray-300"
                    }`}
              >
                <div className="flex items-center gap-1">
                  <span className="text-primary text-xl">
                    {method === "card" ? (
                      <IoIosCheckmarkCircle />
                    ) : (
                      <FaRegCircle />
                    )}
                  </span>
                  <span>Debit Card</span>
                </div>
                {/* icons */}
                <FaCcMastercard className="text-primary text-xl" />
              </div>

              {/* bank transfer */}
              <div
                onClick={() => setMethod("transfer")}
                id="methods"
                className={`w-full flex items-center justify-between border 
                    rounded-md p-2 transition-all duration-300 ease-in-out cursor-pointer ${
                      method === "transfer"
                        ? "border-primary"
                        : "border-gray-300"
                    }`}
              >
                <div className="flex items-center gap-1">
                  <span className="text-primary text-xl">
                    {method === "transfer" ? (
                      <IoIosCheckmarkCircle />
                    ) : (
                      <FaRegCircle />
                    )}
                  </span>
                  <span>Bank Transfer</span>
                </div>
                {/* icons */}
                <AiFillBank className="text-primary text-xl" />
              </div>

              {/* end bank transfer */}
            </div>
            {/* end payment methods */}

            {/* rendered method */}
            {method === "card" && (
              <>
                <div className="bg-[#FFF1EE] flex flex-col gap-3 p-2">
                  <h2 className="mb-2">Card Information</h2>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="holderName" className="text-sm">
                      Card Holder Name
                    </label>
                    <input
                      type="text"
                      name="holderName"
                      placeholder="Enter Card Holder Name"
                      className="w-full focus:outline-none focus:ring-2 focus:ring-primary bg-background p-2 rounded-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-2 relative">
                    <label htmlFor="cardType" className="text-sm">
                      Select Payment Method
                    </label>
                    <input
                      type="text"
                      name="cardType"
                      placeholder="Debit Card"
                      className="w-full focus:outline-none focus:ring-2 focus:ring-primary bg-background p-2 rounded-sm"
                    />
                    <Image
                      alt="cardImage"
                      src={"/mastercard.svg"}
                      width={30}
                      height={30}
                      className="absolute right-0 top-[50%]"
                    />
                  </div>
                  {/* card details */}
                  <div className="flex items-center gap-5 justify-evenly">
                    <div className="">
                      <label htmlFor="expiryDate" className="text-sm">
                        Expiry date
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        placeholder="10/27"
                        className="w-full focus:outline-none focus:ring-2 focus:ring-primary bg-background p-2 rounded-sm"
                      />
                    </div>
                    <div className="">
                      <label htmlFor="cvv" className="text-sm">
                        CVV
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        placeholder="123"
                        className="w-full focus:outline-none focus:ring-2 focus:ring-primary bg-background p-2 rounded-sm"
                      />
                    </div>
                  </div>
                  {/* end card detaisl */}
                </div>
              </>
            )}

            {/* rendered method */}

            {/* cta-button */}
            <div className="flex items-center gap-5 justify-evenly">
              <button
                onClick={() => handleCloseModal}
                className="w-full border border-primary cursor-pointer text-primary px-4 py-3 rounded-sm
                        hover:bg-primary/10 transition duration-150 ease-in-out text-center font-semibold"
              >
                <span className="">Cancel</span>
              </button>

              <button
                className="w-full border border-primary bg-primary cursor-pointer text-white px-4 md:px-6 md:py-3 flex
                          items-center rounded-sm hover:bg-primary/90 transition duration-150 ease-in-out text-center font-semibold"
              >
                <GoPlus className="text-xl hidden md:block" />
                <span className=" ml-2">Fund Wallet</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

export default FundWallet;
