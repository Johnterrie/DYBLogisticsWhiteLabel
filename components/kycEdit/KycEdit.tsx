"use client";
import KycEditForm from "../../components/sections/kycEditForm/KycEditForm";
import KycStatus from "../profile/statusComponents/KycStatus";
import React from "react";

const KycEdit = () => {
  return (
    <div>
      <KycStatus status="approved" activeTab="profile" />
      <KycEditForm />
    </div>
  );
};

export default KycEdit;
