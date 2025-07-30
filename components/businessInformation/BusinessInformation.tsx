"use client";
import CollapseCard from "../../components/sections/collapseCard/CollapseCard";
import KycStatus from "../profile/statusComponents/KycStatus";
import React from "react";

const BusinessInformation = () => {
  return (
    <div className="">
      <KycStatus status="pending" activeTab="profile" />
      <CollapseCard />
    </div>
  );
};

export default BusinessInformation;
