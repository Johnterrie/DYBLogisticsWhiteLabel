import Image from "next/image";
import StageControl from "@/components/on-boarding/stageControl";

function OnBoarding() {
  return (
    <>
      <section className="bg-background fixed min-h-[100dvh] inset-0 p-5 z-[500] flex flex-col gap-[5%] md:gap-[10%] space-y-5 overflow-y-scroll overflow-x-hidden">
        <div className="w-full mb-5">
          <Image alt="logo" src={"/logo.svg"} width={100} height={100} />
        </div>
        <StageControl />
      </section>
    </>
  );
}

export default OnBoarding;
