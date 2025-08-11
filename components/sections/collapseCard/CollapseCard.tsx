"use client";
import StepProgressBar from "../../sections/stepProgressBar/StepProgressBar";
import React, { useState } from "react";

const CollapseCard = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  // Form state
  const [companyName, setCompanyName] = useState("");
  const [companyType, setCompanyType] = useState("Logistics");
  const [contactDetails, setContactDetails] = useState("");
  const [companyLogo, setCompanyLogo] = useState("");

  const handleSubmit = async () => {
    // const payload = { companyName, companyType, contactDetails, companyLogo };
    // try {
    //   const response = await fetch("/api/kyc", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(payload),
    //   });
    //   if (!response.ok) throw new Error("Failed to submit business info");
    //   const result = await response.json();
    //   console.log("Success:", result);
    //   if (step < totalSteps) setStep(step + 1);
    // } catch (error) {
    //   console.error("Error submitting form:", error);
    // }
  };

  return (
    <div className="relative px-4 sm:px-6 md:px-12 lg:px-24 xl:px-40 mx-auto py-14 mt-12 max-w-7xl">
      {/* Layer 3 (bottom layer, peeking at top) */}
      <div className="absolute top-[-32px] left-4 right-4 sm:left-6 sm:right-6 md:left-12 md:right-12 lg:left-24 lg:right-24 xl:left-40 xl:right-40 mx-auto max-w-[90%] md:max-w-[80%] lg:max-w-[706.2px] h-[300px] sm:h-[350px] md:h-[358.82px] border-gray-300 bg-[#FFF8F5] shadow-[0_-3.27px_50px_-12px_rgba(0,0,0,0.25)] rounded-xl z-0"></div>

      {/* Layer 2 (middle layer, peeking above top layer) */}
      <div className="absolute top-[-4px] left-2 right-2 sm:left-4 sm:right-4 md:left-8 md:right-8 lg:left-16 lg:right-16 xl:left-32 xl:right-32 mx-auto max-w-[95%] md:max-w-[85%] lg:max-w-[812.46px] h-[320px] sm:h-[380px] md:h-[412.77px] border-gray-400 bg-[#FFF8F5] shadow-[0_-3.27px_50px_-12px_rgba(0,0,0,0.25)] rounded-xl z-10"></div>

      {/* Layer 1 (top layer, fully visible) */}
      <div className="relative w-full max-w-[1000.47px] min-h-[350px] sm:min-h-[400px] md:h-[412.77px] mx-auto bg-[#FFF8F5] rounded-xl z-20 shadow-[0_-3.27px_50px_-12px_rgba(0,0,0,0.25)] p-4 sm:p-6 md:p-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">
          Business Information Setup
        </h2>
        <p className="text-xs sm:text-sm text-gray-700 font-semibold mb-4 sm:mb-6 md:mb-8">
          Provide key company details to personalize your logistics dashboard.
        </p>

        <div className="flex flex-col lg:flex-row lg:justify-between lg:space-x-8 space-y-6 lg:space-y-0">
          <div className="flex-1 space-y-4 sm:space-y-6">
            <div>
              <label className="text-sm sm:text-base md:text-lg font-semibold block">
                Company Name
              </label>
              <p className="text-gray-400 text-xs sm:text-sm mt-1 mb-2 sm:mb-3">
                Enter the legal name of your business. This will appear across
                the platform and on any invoices or communications with your
                customers
              </p>
              <input
                type="text"
                required
                placeholder="(required field)"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full max-w-[292.62px] h-[36.78px] bg-white rounded-lg border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-sm sm:text-base md:text-lg font-semibold block">
                Company Type
              </label>
              <p className="text-gray-400 text-xs sm:text-sm mt-1 mb-2 sm:mb-3">
                Select the type of business you operate. This helps the platform
                tailor features and reports specific to your logistics type.
              </p>
              <select
                value={companyType}
                onChange={(e) => setCompanyType(e.target.value)}
                className="w-full max-w-[292.62px] h-[36.78px] bg-white rounded-lg border border-gray-300 px-3 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {/* <option value="" disabled>Select type</option> */}
                <option value="Logistics">Logistics</option>
                <option value="E-commerce">E-commerce</option>
                <option value="Tech">Tech</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Finance">Finance</option>
                <option value="Media">Media</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div className="flex-1 space-y-4 sm:space-y-6">
            <div>
              <label className="text-sm sm:text-base md:text-lg font-semibold block">
                Business Contact Details
              </label>
              <p className="text-gray-400 text-xs sm:text-sm mt-1 mb-2 sm:mb-3">
                Enter key contact information so customers and the platform can
                reach you.
              </p>
              <input
                type="text"
                placeholder="Phone or Email"
                value={contactDetails}
                onChange={(e) => setContactDetails(e.target.value)}
                className="w-full max-w-[292.62px] h-[36.78px] bg-white rounded-lg border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-sm sm:text-base md:text-lg font-semibold block">
                Company Logo Upload
              </label>
              <p className="text-gray-400 text-xs sm:text-sm mt-1 mb-2 sm:mb-3">
                Upload your company logo to create a personalized, branded
                experience for your users.
              </p>
              <input
                type="text"
                placeholder="File upload (image only)"
                className="w-full max-w-[292.62px] h-[36.78px] bg-white rounded-lg border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                value={companyLogo}
                onChange={(e) => setCompanyLogo(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
      <StepProgressBar
        currentStep={step}
        totalSteps={totalSteps}
        onNext={handleSubmit}
      />
    </div>
  );
};

export default CollapseCard;
