import Image from "next/image";
import Link from "next/link";
import { IoIosClose } from "react-icons/io";
function Logout() {
  return (
    <>
      <section className="bg-[#F8F8F8F5] w-full h-full flex justify-center">
        {/* logout modal */}
        <div
          style={{
            boxShadow: "0px 4px 30px rgba(0, 0, 0, 0.1)",
          }}
          className="flex flex-col gap-3 p-3 w-full max-w-[250px] h-fit bg-white rounded-lg items-center mt-10"
        >
          <div className="w-full flex">
            <Link
              href={"/dashboard"}
              className="ml-auto border border-gray-400 rounded-full bg-white flex items-center justify-center"
            >
              <IoIosClose className="text-2xl" />
            </Link>
          </div>
          <Image
            alt=""
            src={"/caution.svg"}
            className=""
            width={60}
            height={60}
          />
          {/* text content */}
          <div className="flex flex-col items-center gap-1">
            <h2 className="text-lg md:text-2xl font-bold text-center">
              Logout
            </h2>
            <p className="text-sm text-center">
              Are you sure you want to logout?
            </p>

            <Link
              href={"/login"}
              className="w-full border border-primary cursor-pointer
            text-white bg-primary rounded-lg px-4 py-2 mt-4 hover:bg-primary/90 transition duration-150 ease-in-out text-center"
            >
              Logout
            </Link>
            <Link
              href={"/dashboard"}
              className="w-full border border-primary cursor-pointer
            text-primary bg-transparent rounded-lg px-4 py-2 mt-2 hover:bg-primary/10 transition duration-150 ease-in-out text-center"
            >
              Cancel
            </Link>
          </div>
        </div>
        {/* end logout modal */}
      </section>
    </>
  );
}

export default Logout;
