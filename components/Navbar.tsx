"use client";
import Image from "next/image";
import Link from "next/link";
import { CiSearch } from "react-icons/ci";
import { FaMoon } from "react-icons/fa6";
import { IoIosNotifications } from "react-icons/io";
import { IoMenuOutline } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { RiDashboardHorizontalLine } from "react-icons/ri";
import { LiaShuttleVanSolid } from "react-icons/lia";
import { CiCalculator1 } from "react-icons/ci";
import { IoWalletOutline } from "react-icons/io5";
import { CiLogout } from "react-icons/ci";
import { MdSupportAgent } from "react-icons/md";
import { FaRegAddressBook } from "react-icons/fa6";
import { CgProfile } from "react-icons/cg";
import { useState } from "react";
import { usePathname } from "next/navigation";
function Navbar() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const pathName = usePathname();
  return (
    <>
      <nav className="sticky md:static top-0 left-0 z-[50] bg-white w-full p-5 md:border-b border-b-shade-gray/40 flex flex-col gap-3 overflow-x-hidden">
        <div className="max-cont flex items-center justify-between">
          <Image
            alt="logo"
            src={"/logo.svg"}
            width={100}
            height={100}
            className="hidden md:block"
          />
          <Image
            alt="logo"
            src={"/logo.svg"}
            width={70}
            height={70}
            className="md:hidden"
          />

          {/* mobile nav */}
          <div className="md:hidden">
            {/* munu */}
            <div onClick={() => setIsNavOpen(true)}>
              <IoMenuOutline className="text-2xl" />
            </div>
            <div
              onClick={() => setIsNavOpen(false)}
              className={`${
                isNavOpen ? "fixed" : "hidden"
              } bg-black/50 top-0 left-0 w-screen h-screen z-[100] duration-200 ease-in-out`}
            />
            {/* nav */}
            <div
              onClick={() => {
                setTimeout(() => {
                  setIsNavOpen(false);
                }, 500);
              }}
              className={`${
                isNavOpen ? "right-0 opacity-100" : "opacity-0 right-[-100%]"
              } fixed z-[500] duration-200 ease-in-out top-0 bg-white min-w-[50%] min-h-[100dvh] p-5 flex flex-col gap-5`}
            >
              <div onClick={() => setIsNavOpen(false)} className="w-full flex">
                <IoMdClose className="text-3xl text-primary ml-auto" />
              </div>
              <Link
                href={"/dashboard"}
                className={`${
                  pathName.includes("/dashboard")
                    ? "text-primary"
                    : "text-shade-gray"
                } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-lg flex items-center gap-3`}
              >
                <RiDashboardHorizontalLine className="text-xl" />
                Dashboard
              </Link>
              <Link
                href={"/shipment"}
                className={`${
                  pathName.includes("/shipment")
                    ? "text-primary"
                    : "text-shade-gray"
                } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-lg flex items-center gap-3`}
              >
                <LiaShuttleVanSolid className="text-xl" />
                Shipment
              </Link>
              <Link
                href={"/rate-calculator"}
                className={`${
                  pathName.includes("/rate-calculator")
                    ? "text-primary"
                    : "text-shade-gray"
                } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-lg flex items-center gap-3`}
              >
                <CiCalculator1 className="text-xl" />
                Rate Calculator
              </Link>
              <Link
                href={"/payments-&-wallet"}
                className={`${
                  pathName.includes("/payments-&-wallet")
                    ? "text-primary"
                    : "text-shade-gray"
                } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-lg flex items-center gap-3`}
              >
                <IoWalletOutline className="text-xl" />
                Payments & Wallet
              </Link>
              <Link
                href={"/address-book"}
                className={`${
                  pathName.includes("/address-book")
                    ? "text-primary"
                    : "text-shade-gray"
                } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-lg flex items-center gap-3`}
              >
                <FaRegAddressBook className="text-xl" />
                Address Book
              </Link>
              <Link
                href={"/profile-&-kyc"}
                className={`${
                  pathName.includes("/profile-&-kyc")
                    ? "text-primary"
                    : "text-shade-gray"
                } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-lg flex items-center gap-3`}
              >
                <CgProfile className="text-xl" />
                Profile & KYC
              </Link>
              <Link
                href={"/support"}
                className={`${
                  pathName.includes("/support")
                    ? "text-primary"
                    : "text-shade-gray"
                } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-lg flex items-center gap-3`}
              >
                <MdSupportAgent className="text-xl" />
                Support
              </Link>
              <Link
                href={"/logout"}
                className={`${
                  pathName.includes("/logout")
                    ? "text-primary"
                    : "text-shade-gray"
                } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-lg flex items-center gap-3`}
              >
                <CiLogout className="text-xl" />
                Logout
              </Link>
            </div>
          </div>

          {/* desktop */}
          <label
            htmlFor="search"
            className="w-full max-w-[50%] border border-shade-gray/40 hidden md:flex items-center gap-5 p-2"
          >
            <CiSearch className="text-2xl text-shade-gray" />
            <input
              type="text"
              placeholder="search..."
              className="w-full focus:outline-none"
            />
          </label>

          <div className="hidden md:flex items-center gap-3 text-shade-gray">
            <FaMoon className="text-xl" />
            <Link href={"/notifications"}>
              <IoIosNotifications className="text-2xl" />
            </Link>
            <div className="flex items-center gap-2">
              <Image
                alt="user profile"
                src={"/profile.svg"}
                width={40}
                height={40}
              />
              <div className="flex flex-col text-sm text-shade-gray">
                <span>Charles Okocha</span>
                <span>user</span>
              </div>
            </div>
          </div>
        </div>
        {/* mobile search */}
        <label
          htmlFor="mobile_search"
          className="bg-shade-gray/15 rounded-3xl px-4  p-2 flex md:hidden items-center justify-between gap-3"
        >
          <input
            type="text"
            placeholder="Enter your tracking number"
            className="w-full focus:outline-none placeholder:text-xs"
          />
          <div className="p-2 w-fit rounded-full bg-primary text-white">
            <CiSearch className="text-2xl" />
          </div>
        </label>
      </nav>
    </>
  );
}

export default Navbar;
