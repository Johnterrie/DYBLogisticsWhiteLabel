import WalletHeader from "@/components/payments-&-wallet/walletheader";
import StatsCard from "@/components/statsCard";
import PaymentsTable from "@/components/payments-&-wallet/paymentsTable";
function PaymentsAndWallet() {
  return (
    <>
      <section className="w-full h-full p-5 flex flex-col gap-5">
        {/* header */}
        <WalletHeader />
        <div className="w-full flex flex-col md:flex-row items-center gap-5">
          <StatsCard title="Account balance" type="money" value={"2,000,000"} />
          <StatsCard
            title="Pending Withdrawal"
            type="money"
            value={"1,000,000"}
          />
        </div>

        <PaymentsTable />
      </section>
    </>
  );
}

export default PaymentsAndWallet;
