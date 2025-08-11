import SupportControls from "@/components/support/controls";
import SupportTable from "@/components/support/SupportTable";

function Support() {
  return (
    <div className="relative w-full p-5 flex flex-col gap-5">
      {/* header */}
      <header className="flex md:flex-row flex-col items-center md:justify-between gap-3 md:gap-0 mb-6">
        <h1 className="text-2xl font-bold text-center md:text-start">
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
    </div>
  );
}

export default Support;
