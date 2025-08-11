import React from "react";
import AccountSummary from "../../../components/dashboard/accountSummary/AccountSummary";
import ShipmentSummary from "../../../components/dashboard/shipmentSummary/ShipmentSummary";
import DashBoardHeadLine from "../../../components/dashboard/dashboardHeadline/DashboardHeadline";
import ActivityFeed from "../../../components/dashboard/activityFeeds/ActivityFeeds";
import ButtonGroup from "../../../components/dashboard/buttonGroup/ButtonGroup";

const page = () => {
  return (
    <section className="relative w-full p-5 flex flex-col gap-5">
      <DashBoardHeadLine />
      <AccountSummary />
      <ShipmentSummary />
      <div>
        <ActivityFeed />
      </div>
      <div>
        <ButtonGroup />
      </div>
    </section>
  );
};

export default page;
