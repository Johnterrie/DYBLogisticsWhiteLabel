// import Link from "next/link";
function BoxLayout({
  children,
  buttonText,
  stage,
  handleStageChange,
  handleGoBack,
}: {
  children: React.ReactNode;
  buttonText: string;
  stage: number;
  handleGoBack: () => void;
  handleStageChange: () => void;
}) {
  return (
    <>
      <div className="flex flex-col items-center gap-5">
        <div className="relative w-[90%] md:w-[80%] mx-auto">
          {/* 3rd box layer */}
          <div
            style={{
              boxShadow: "0px 0px 30px 0px rgba(0, 0, 0, 0.35)",
            }}
            className="hidden lg:block absolute transform translate-y-[-10%] left-[50%] translate-x-[-50%] 
              z-[-2] h-full bg-[#FFF8F5] w-[80%]"
          />
          {/* 2nd box layer */}
          <div
            style={{
              boxShadow: "0px 0px 20px 0px rgba(0, 0, 0, 0.3)",
            }}
            className="hidden md:block absolute transform translate-y-[-5%] left-[50%] translate-x-[-50%] 
              z-[-1] h-full bg-[#FFF8F5] w-[90%]"
          />
          {/* 1st box layer */}
          <div
            className="w-full h-full bg-[#FFF8F5] p-5 md:p-0 md:py-10 md:px-5"
            style={{
              boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.25)",
            }}
          >
            {children}
          </div>
        </div>
        <div className="w-[90%] md:w-[80%] flex flex-col md:flex-row items-center md:justify-between gap-3">
          {stage !== 0 && stage <= 5 && (
            <>
              <div className="w-full flex items-center gap-3">
                {/* loading step */}
                <div className="relative w-full h-[3px] bg-gray-200 rounded-full">
                  <div
                    className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-300"
                    style={{
                      width: `${(stage / 5) * 100}%`,
                    }}
                  ></div>
                </div>
                {/* step number */}
                <div className="whitespace-nowrap font-semibold">
                  step {stage} of 5
                </div>
              </div>
              <button
                onClick={handleGoBack}
                className="w-full md:w-fit mx-auto md:mx-0 md:ml-auto px-6 py-3 bg-primary text-background rounded-sm"
              >
                Back
              </button>
            </>
          )}
          <button
            onClick={handleStageChange}
            className="w-full md:w-fit mx-auto md:mx-0 md:ml-auto px-6 py-3 bg-primary text-background rounded-sm"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </>
  );
}

export default BoxLayout;
