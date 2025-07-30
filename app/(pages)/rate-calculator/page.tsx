import RateForm from "@/components/rate-calculator/rateForm";

function RateCalculator() {
  return (
    <section className="relative w-full p-5 flex flex-col gap-5">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Rate Calculator</h1>
      </header>
      <div className="w-full">
        <RateForm />
      </div>
    </section>
  );
}

export default RateCalculator;
