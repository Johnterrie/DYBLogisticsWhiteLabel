"use client";
import React, { useState } from "react";
import Image from "next/image";

const KycEditForm = () => {
  // State to hold form inputs
  const [formData, setFormData] = useState({
    companyName: "",
    primaryContact: "",
    phone: "",
    businessAddress: "",
    registrationNumber: "",
    industry: "",
  });

  // State for feedback
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    // try {
    //   const response = await fetch("http://dyb/api/kyc/edit", {
    //     method: "POST", // or PUT if updating
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify(formData),
    //   });

    //   if (!response.ok) {
    //     throw new Error(`Error: ${response.status}`);
    //   }

    //   const data = await response.json();
    //   setSuccess("Company info updated successfully!");
    //   console.log("Response from API:", data);
    // } catch (err) {
    //   setError(err.message || "Something went wrong");
    // } finally {
    //   setLoading(false);
    // }
  };

  return (
    <div className="py-6 px-4 lg:px-24 2xl:px-96">
      <div className="flex gap-[64px]">
        <h2>Company Logo:</h2>
        <Image
          src="/images/dyblogo.svg"
          alt="Company Logo"
          width={130}
          height={57.39}
        />
      </div>
      <div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Company Name */}
          <div className="flex items-center gap-[64px] py-6">
            <label htmlFor="companyName" className="text-black">
              Company Name:
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="ABC Logistics"
              className="w-[426px] h-[53px] bg-white border-[0.5px] border-gray-300 focus:outline-none rounded-lg p-6 text-lg"
            />
          </div>
          {/* Primary Contact */}
          <div className="flex items-center gap-[64px] py-4">
            <label htmlFor="primaryContact" className="text-black">
              Primary Contact:
            </label>
            <input
              id="primaryContact"
              name="primaryContact"
              type="text"
              value={formData.primaryContact}
              onChange={handleChange}
              placeholder="Mecury Paul"
              className="w-[426px] h-[53px] bg-white border-[0.5px] border-gray-300 focus:outline-none rounded-lg p-6 text-lg"
            />
          </div>
          {/* Phone */}
          <div className="flex items-center gap-[134px] py-4">
            <label htmlFor="phone" className="text-black">
              Phone:
            </label>
            <input
              id="phone"
              name="phone"
              type="text"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+2349012676322"
              className="w-[426px] h-[53px] bg-white border-[0.5px] border-gray-300 focus:outline-none rounded-lg p-6 text-lg"
            />
          </div>
          {/* Business Address */}
          <div className="flex items-center gap-[45px] py-4">
            <label htmlFor="businessAddress" className="text-black">
              Business Address:
            </label>
            <textarea
              id="businessAddress"
              name="businessAddress"
              value={formData.businessAddress}
              onChange={(e) => handleChange(e)}
              placeholder="Jamiu Odunsi Street Highlink Royal Castle Estate Harris Drive Lekki, Eti-Osa, Lagos"
              rows={2}
              className="w-[426px] h-[53px] bg-white border-[0.5px] border-gray-300 focus:outline-none rounded-lg p-6 text-lg resize-none"
            />
          </div>
          {/* Registration Number */}
          <div className="flex items-center gap-[30px] py-4">
            <label htmlFor="registrationNumber" className="text-black">
              Registration Number:
            </label>
            <input
              id="registrationNumber"
              name="registrationNumber"
              type="text"
              value={formData.registrationNumber}
              onChange={handleChange}
              placeholder="1234567"
              className="w-[426px] h-[53px] bg-white border-[0.5px] border-gray-300 focus:outline-none rounded-lg p-6 text-lg"
            />
          </div>
          {/* Industry */}
          <div className="flex items-center gap-[124px] py-4">
            <label htmlFor="industry" className="text-black">
              Industry:
            </label>
            <input
              id="industry"
              name="industry"
              type="text"
              value={formData.industry}
              onChange={handleChange}
              placeholder="Logistics"
              className="w-[426px] h-[53px] bg-white border-[0.5px] border-gray-300 focus:outline-none rounded-lg p-6 text-lg"
            />
          </div>
          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`bg-primary w-[149.58px] text-white px-4 py-1.5 text-sm rounded-md hover:bg-orange-600 transition cursor-pointer ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Saving..." : "Edit"}
          </button>
          {/* Success/Error messages */}
          {error && <p className="text-red-600 mt-2">{error}</p>}
          {success && <p className="text-green-600 mt-2">{success}</p>}
        </form>
      </div>
    </div>
  );
};

export default KycEditForm;
