"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
function Login() {
  const router = useRouter();
  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement> | React.FormEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    router.push("/dashboard");
  };
  return (
    <>
      <div className="fixed inset-0 h-screen z-[500] w-screen bg-background p-5 flex flex-col gap-5">
        <div className="w-full mb-5">
          <Image alt="logo" src={"/logo.svg"} width={100} height={100} />
        </div>
        <div className="h-full flex items-center">
          {/* form */}
          <div className="w-full md:w-1/2">
            <form
              onSubmit={(e) => handleSubmit(e)}
              className="flex flex-col items-center gap-3"
            >
              {/* header */}
              <div className="flex flex-col items-center gap-2">
                <h2 className="text-center text-3xl md:text-4xl font-bold">
                  Welcome back, Admin
                </h2>
                <p className="text-gray-500/80 text-center">
                  Enter your company email and role password to continue.
                </p>
              </div>

              {/* form */}
              {/* email */}
              <div className="w-full md:w-[80%] flex flex-col gap-2">
                <label htmlFor="companyEmail">Email</label>
                <input
                  type="text"
                  className="border border-gray-300 focus:outline-none p-3 rounded-md focus:ring-2 focus:ring-primary"
                  placeholder="companyemail@example.com"
                />
              </div>
              {/* end email */}

              {/* password */}
              <div className="w-full md:w-[80%] flex flex-col gap-2">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  className="border border-gray-300 focus:outline-none p-3 rounded-md focus:ring-2 focus:ring-primary"
                  placeholder="Enter your password"
                />
              </div>
              {/* end-password */}

              {/* submit button */}
              <button
                type="submit"
                onSubmit={(e) => handleSubmit(e)}
                className="bg-primary text-white hover:bg-primary/95 transition-colors 
              duration-300 cursor-pointer w-full md:w-[80%] mx-auto p-3 md:p-4 rounded-full md:text-xl font-semibold"
              >
                Log In
              </button>

              {/* sign up */}
              <span className="text-gray-500/80 text-center">
                Is your company not registered?{" "}
                <Link
                  href={"/on-boarding"}
                  className="text-primary font-semibold"
                >
                  Sign up
                </Link>
              </span>
            </form>
          </div>

          {/* end form */}

          <div className="hidden md:block w-1/2 relative bg-[#F8F8F8F5] relative">
            <Image
              alt="boxed"
              src={"/boxes.svg"}
              width={500}
              height={500}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
