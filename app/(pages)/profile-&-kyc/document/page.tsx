"use client";
import DocumentUploaded from "../../../../components/sections/documentUploaded/DocumentUploaded";
import KycStatus from "../../../../components/profile/statusComponents/KycStatus";
import React from "react";

const page = () => {
  return (
    <section>
      <KycStatus status="verified" activeTab="kyc" />
      <DocumentUploaded />
    </section>
  );
};

export default page;
