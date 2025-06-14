"use client";
import Link from "next/link";
import { RiDashboardHorizontalLine } from "react-icons/ri";
import { LiaShuttleVanSolid } from "react-icons/lia";
import { CiCalculator1 } from "react-icons/ci";
import { IoWalletOutline } from "react-icons/io5";
import { CiLogout } from "react-icons/ci";
import { MdSupportAgent } from "react-icons/md";
import { FaRegAddressBook } from "react-icons/fa6";
import { CgProfile } from "react-icons/cg";
import { usePathname } from "next/navigation";
function SideBar() {
  const pathName = usePathname();
  return (
    <>
      <nav
        className="fixed bg-background h-full border border-shade-gray/50 min-w-fit 
       p-5 hidden md:flex flex-col gap-5"
      >
        <Link
          href={"/dashboard"}
          className={`${
            pathName.includes("/dashboard") ? "text-primary" : "text-shade-gray"
          } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-base flex items-center gap-3`}
        >
          <RiDashboardHorizontalLine className="text-lg" />
          Dashboard
        </Link>
        <Link
          href={"/shipment"}
          className={`${
            pathName.includes("/shipment") ? "text-primary" : "text-shade-gray"
          } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-base flex items-center gap-3`}
        >
          <LiaShuttleVanSolid className="text-lg" />
          Shipment
        </Link>
        <Link
          href={"/rate-calculator"}
          className={`${
            pathName.includes("/rate-calculator")
              ? "text-primary"
              : "text-shade-gray"
          } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-base flex items-center gap-3`}
        >
          <CiCalculator1 className="text-lg" />
          Rate Calculator
        </Link>
        <Link
          href={"/payments-&-wallet"}
          className={`${
            pathName.includes("/payments-&-wallet")
              ? "text-primary"
              : "text-shade-gray"
          } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-base flex items-center gap-3`}
        >
          <IoWalletOutline className="text-lg" />
          Payments & Wallet
        </Link>
        <Link
          href={"/address-book"}
          className={`${
            pathName.includes("/address-book")
              ? "text-primary"
              : "text-shade-gray"
          } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-base flex items-center gap-3`}
        >
          <FaRegAddressBook className="text-lg" />
          Address Book
        </Link>
        <Link
          href={"/profile-&-kyc"}
          className={`${
            pathName.includes("/profile-&-kyc")
              ? "text-primary"
              : "text-shade-gray"
          } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-base flex items-center gap-3`}
        >
          <CgProfile className="text-lg" />
          Profile & KYC
        </Link>
        <Link
          href={"/support"}
          className={`${
            pathName.includes("/support") ? "text-primary" : "text-shade-gray"
          } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-base flex items-center gap-3`}
        >
          <MdSupportAgent className="text-lg" />
          Support
        </Link>
        <Link
          href={"/logout"}
          className={`${
            pathName.includes("/logout") ? "text-primary" : "text-shade-gray"
          } hover:text-primary duration-150 ease-in-out cursor-pointer 
                font-semibold text-base flex items-center gap-3`}
        >
          <CiLogout className="text-lg" />
          Logout
        </Link>
      </nav>
    </>
  );
}

export default SideBar;
