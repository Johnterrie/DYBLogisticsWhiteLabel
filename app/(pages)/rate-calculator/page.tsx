import RateForm from "@/components/rate-calculator/rateForm";

function RateCalculator() {
  return (
    <>
      <section className="w-full p-5 flex flex-col gap-5">
        <header className="">
          <h1 className="text-lg md:text-xl font-bold">Rate Calculator</h1>
        </header>
        <div className="w-full md:w-[90%] mr-auto">
          <RateForm />
        </div>
      </section>
    </>
  );
}

export default RateCalculator;
