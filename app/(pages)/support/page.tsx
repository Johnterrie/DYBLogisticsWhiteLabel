import SupportControls from "@/components/support/controls";
import SupportTable from "@/components/support/SupportTable";
function Support() {
  return (
    <>
      <section className="w-full p-5 flex flex-col gap-5">
        {/* header */}
        <header className="flex md:flex-row flex-col items-center md:justify-between gap-3 md:gap-0">
          <h1 className="text-lg md:text-2xl font-semibold text-center md:text-start">
            Support Center
          </h1>
          <div className="md:w-1/3">
            <SupportControls />
          </div>
        </header>
        {/* Table */}
        <div className="w-full">
          <SupportTable />
        </div>
      </section>
    </>
  );
}

export default Support;
