"use client";
import BoxLayout from "./box-layout";
import { useState, useRef, useEffect } from "react";
import { FaChevronDown } from "react-icons/fa";
import { FaPen } from "react-icons/fa6";
import Toggle from "../Toggle";
import GetStarted from "./stages/getStarted";
import CompletionLoader from "./CompletionLoader";
import { useRouter } from "next/navigation";
function StageControl() {
  const [stageNumber, setStageNumber] = useState(0);
  const [stageOneState, setStageOneState] = useState<{
    companyName: string;
    companyType: string;
    businessContactDetails: string;
    companyLogo: File | null;
  }>({
    companyName: "",
    companyType: "Logistics",
    businessContactDetails: "",
    companyLogo: null,
  });
  const typedDataRef = useRef<HTMLDivElement | null>(null);
  const [typeSelectorClicked, setTypeSelectorClicked] = useState(false);
  const typeOptions = [
    { value: "Logistics", label: "Logistics", selected: false },
    { value: "Freight", label: "Freight", selected: false },
    { value: "Courier", label: "Courier", selected: false },
    { value: "Other", label: "Other", selected: false },
  ];
  const updatedTypeOptions = typeOptions.map((option) => {
    return {
      ...option,
      selected: option.value === stageOneState.companyType,
    };
  });
  const handleTypeSelectorChange = (e: React.MouseEvent<HTMLDivElement>) => {
    const selectedValue = e.currentTarget.getAttribute("data-value");
    if (selectedValue) {
      setStageOneState((prev) => ({
        ...prev,
        companyType: selectedValue,
      }));
    }
    setTypeSelectorClicked(false);
  };

  const [stageTwoState, setStageTwoState] = useState<{
    companyRegNumber: string;
    companyLicenseDocuments: File | null;
  }>({
    companyRegNumber: "",
    companyLicenseDocuments: null,
  });

  const [stageThreeState, setStageThreeState] = useState({
    shoppingZones: "International",
    deliveryOptions: "Same-Day",
    pricingModel: "Weight-Based",
    additionalServices: "Insurance",
  });

  const shippingOptions = [
    { value: "Domestic", label: "Domestic", selected: false },
    { value: "International", label: "International", selected: false },
  ];
  const updatedShippingOptions = shippingOptions.map((option) => {
    return {
      ...option,
      selected: option.value === stageThreeState.shoppingZones,
    };
  });
  const [shippingSelcectorClicked, setShippingSelectorClicked] =
    useState(false);
  const handleShippingSelectorChange = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    const selectedValue = e.currentTarget.getAttribute("data-value");

    if (selectedValue) {
      setStageThreeState((prev) => ({
        ...prev,
        shoppingZones: selectedValue,
      }));
    }
    setShippingSelectorClicked(false);
  };

  const deliveryOptions = [
    { value: "Express", label: "Express", selected: false },
    { value: "Same-Day", label: "Same-Day", selected: false },
    { value: "Standard", label: "Standard", selected: false },
  ];
  const updatedDeliveryOptions = deliveryOptions.map((option) => {
    return {
      ...option,
      selected: option.value === stageThreeState.deliveryOptions,
    };
  });
  const [deliveryOptionsSelectorClicked, setDeliveryOptionsSelectorClicked] =
    useState(false);

  const handleDeliveryOptionsChange = (e: React.MouseEvent<HTMLDivElement>) => {
    const selectedValue = e.currentTarget.getAttribute("data-value");

    if (selectedValue) {
      setStageThreeState((prev) => ({
        ...prev,
        deliveryOptions: selectedValue,
      }));
    }

    setDeliveryOptionsSelectorClicked(false);
  };

  const pricingModelOptions = [
    { id: 1, value: "Weight-Based", label: "Weight-Based", selected: false },
    {
      id: 2,
      value: "Distance-Based",
      label: "Distance-Based",
      selected: false,
    },
  ];
  const updatedPricingModelOptions = pricingModelOptions.map((option) => {
    return {
      ...option,
      selected: option.value === stageThreeState.pricingModel,
    };
  });
  const handleSelectPricingModelOption = (index: number) => {
    setStageThreeState((prev) => ({
      ...prev,
      pricingModel: updatedPricingModelOptions[index].value,
    }));
  };
  const additionalServicesOptions = [
    { id: 1, value: "Insurance", label: "Insurance", selected: false },
    {
      id: 2,
      value: "Fragile-handling",
      label: "Fragile-handling",
      selected: false,
    },
  ];
  const updatedAdditionalServicesOptions = additionalServicesOptions.map(
    (option) => {
      return {
        ...option,
        selected: option.value === stageThreeState.additionalServices,
      };
    }
  );
  const handleSelectAdditionalServicesOption = (index: number) => {
    setStageThreeState((prev) => ({
      ...prev,
      additionalServices: updatedAdditionalServicesOptions[index].value,
    }));
  };

  const [stageFourState, setStageFourState] = useState({
    memberName: "",
    memberEmail: "",
    memberRole: "Admin",
    permissions: {
      manageAllShipments: false,
      manageCompanySettings: false,
      accessFinancialReports: false,
      manageUserRolesAndPermissions: false,
      manageBillingAndSubscriptions: false,
    },
  });

  const roleOptions = [
    {
      id: 1,
      label: "Admin",
      value: "Admin",
      selected: false,
    },
    {
      id: 2,
      label: "Support",
      value: "Support",
      selected: false,
    },
    {
      id: 3,
      label: "Finance",
      value: "Finance",
      selected: false,
    },
    {
      id: 4,
      label: "Operations",
      value: "Operations",
      selected: false,
    },
    {
      id: 5,
      label: "Add Staff Member",
      value: "Add Staff Member",
      selected: false,
    },
  ];

  const [roleSelectorClicked, setRoleSelectorClicked] = useState(false);

  const updatedRoleOptions = roleOptions.map((option) => {
    return {
      ...option,
      selected: stageFourState.memberRole === option.value,
    };
  });

  const handleRoleOptionSelect = (index: number) => {
    setStageFourState((prev) => ({
      ...prev,
      memberRole: updatedRoleOptions[index].value,
    }));

    setRoleSelectorClicked(false);
  };

  const permissionsOptions = [
    {
      id: 1,
      label: "Manage All Shipments",
      selected: false,
    },
    {
      id: 2,
      label: "Manage Company Settings",
      selected: false,
    },
    {
      id: 3,
      label: "Access Financial Reports",
      selected: false,
    },
    {
      id: 4,
      label: "Manage User Roles & permissions",
      selected: false,
    },
    {
      id: 5,
      label: "Manage Billing & Subscriptions",
    },
  ];

  const permissionLabelToKey: Record<
    string,
    keyof typeof stageFourState.permissions
  > = {
    "Manage All Shipments": "manageAllShipments",
    "Manage Company Settings": "manageCompanySettings",
    "Access Financial Reports": "accessFinancialReports",
    "Manage User Roles & permissions": "manageUserRolesAndPermissions",
    "Manage Billing & Subscriptions": "manageBillingAndSubscriptions",
  };

  const updatedPermissionOptions = permissionsOptions.map((option) => {
    const key = permissionLabelToKey[option.label];
    return {
      ...option,
      selected: key ? stageFourState.permissions[key] : false,
    };
  });
  const handlePermissionOptionsSelect = (label: string) => {
    const key = permissionLabelToKey[label];
    if (!key) return;

    setStageFourState((prev) => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [key]: !prev.permissions[key],
      },
    }));
  };

  const router = useRouter();

  // Handle navigation when onboarding is complete
  useEffect(() => {
    if (stageNumber === 6) {
      setTimeout(() => {
        router.push("/login");
      }, 3000);
    }
  }, [stageNumber, router]);

  if (stageNumber > 5) {
    return <CompletionLoader />;
  }
  return (
    <>
      {stageNumber === 4 ||
        (stageNumber === 5 && (
          <>
            <div
              onClick={() => {
                setStageNumber((prev) => {
                  if (prev === 5) {
                    return 6; // This will trigger the useEffect above
                  }
                  return prev + 1;
                });
              }}
              className="w-[90%] mx-auto flex"
            >
              <button className="w-fit ml-auto border border-primary px-8 py-2 rounded-sm text-primary hover:bg-primary hover:text-white transition-colors duration-200 cursor-pointer">
                Skip
              </button>
            </div>
          </>
        ))}
      <BoxLayout
        stage={stageNumber < 5 ? stageNumber : 5}
        buttonText={stageNumber === 0 ? "Get Started" : "Next"}
        handleGoBack={() =>
          setStageNumber((prev) => {
            if (prev < 0) {
              return 0;
            }
            return prev - 1;
          })
        }
        handleStageChange={() =>
          setStageNumber((prev) => {
            if (prev === 5) {
              return 6; // This will trigger the useEffect above
            }
            return prev + 1;
          })
        }
      >
        {stageNumber === 0 && <GetStarted />}
        {stageNumber === 1 && (
          <>
            {/* header */}
            <div className="">
              <h2 className="font-bold text-lg md:text-xl lg:w-[70%] text-center md:text-start">
                Business Information Setup
              </h2>
              <p className="text-sm md:text-base lg:w-[50%] text-center md:text-start">
                Provide key company details to personalize your logistics
                dashboard.
              </p>
            </div>

            {/* form grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {/* column 1 */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="companyName"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Company Name
                  </label>
                  <span className="text-sm text-gray-400">
                    Enter the legal name of your business. This will appear
                    across the platform and on any invoices or communications
                    with your customers
                  </span>
                  <input
                    type="text"
                    id="companyName"
                    value={stageOneState.companyName}
                    onChange={(e) => {
                      setStageOneState((prev) => ({
                        ...prev,
                        companyName: e.target.value,
                      }));
                    }}
                    className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                    placeholder="(Required field)"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="companyType"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Company Type
                  </label>
                  <span className="text-sm text-gray-400">
                    Select the type of business you operate. This helps the
                    platform tailor features and reports specific to your
                    logistics type.
                  </span>
                  {/* custom select */}
                  <div
                    className="relative group cursor-pointer"
                    id="companyType"
                  >
                    <button
                      onClick={() => {
                        setTypeSelectorClicked((prev) => !prev);
                      }}
                      className="w-full bg-background placeholder:font-semibold focus:outline-none 
                    focus:ring-1 focus:ring-primary rounded-sm p-2 flex items-center justify-between cursor-pointer"
                    >
                      {stageOneState.companyType}
                      <FaChevronDown />
                    </button>
                    {/* options */}
                    <div
                      ref={typedDataRef}
                      className={`absolute top-0 md:-top-[260%] right-0 w-full p-3 md:w-[30%] z-[5] bg-background rounded-sm hidden 
                    flex-col items-center justify-center gap-2 border border-gray-300`}
                      style={{
                        display: typeSelectorClicked ? "flex" : "none",
                      }}
                      onClick={(e) => {
                        handleTypeSelectorChange(e);
                      }}
                    >
                      {updatedTypeOptions.map((option) => {
                        return (
                          <span
                            key={option.value}
                            data-value={option.value}
                            className={`${
                              option.selected ? "bg-gray-200" : "bg-transparent"
                            } 
                              w-full p-1 rounded-sm text-center hover:bg-gray-200`}
                            onClick={handleTypeSelectorChange}
                          >
                            {option.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
              {/* column 2 */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contactDetails"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Business Contact Details
                  </label>
                  <span className="text-sm text-gray-400">
                     Enter key contact information so customers and the platform
                    can reach you.
                  </span>
                  <input
                    type="text"
                    id="contactDetails"
                    value={stageOneState.businessContactDetails}
                    onChange={(e) => {
                      setStageOneState((prev) => ({
                        ...prev,
                        businessContactDetails: e.target.value,
                      }));
                    }}
                    className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                    placeholder="Phone or Email"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="companyLogo"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Company Logo Upload
                  </label>
                  <span className="text-sm text-gray-400">
                    Upload your company logo to create a personalized, branded
                    experience for your users.
                  </span>
                  <input
                    type="file"
                    id="companyLogo"
                    onChange={(e) => {
                      setStageOneState((prev) => ({
                        ...prev,
                        companyLogo: e.target.files ? e.target.files[0] : null,
                      }));
                    }}
                    className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                    placeholder="File upload(image file only)"
                  />
                </div>
                {/* end column */}
              </div>
            </div>
          </>
        )}

        {stageNumber === 2 && (
          <>
            {/* header */}
            <div className="">
              <h2 className="font-bold text-lg md:text-xl lg:w-[70%] text-center md:text-start">
                Business Information Setup
              </h2>
              <p className="text-sm md:text-base lg:w-[50%] text-center md:text-start">
                Provide key company details to personalize your logistics
                dashboard.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {/* column 1 */}
              <div className="flex flex-col gap-3">
                {/* reg number */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="companyRegNumber"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Business Registration Number
                  </label>
                  <span className="text-sm text-gray-400">
                    Enter the legal name of your business. This will appear
                    across the platform and on any invoices or communications
                    with your customers
                  </span>
                  <input
                    type="text"
                    value={stageTwoState.companyRegNumber}
                    onChange={(e) => {
                      setStageTwoState((prev) => ({
                        ...prev,
                        companyRegNumber: e.target.value,
                      }));
                    }}
                    id="companyRegNumber"
                    className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                    placeholder="(Required field)"
                  />
                </div>

                {/* company type */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="companyType"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Company Type
                  </label>
                  <span className="text-sm text-gray-400">
                    Select the type of business you operate. This helps the
                    platform tailor features and reports specific to your
                    logistics type.
                  </span>
                  {/* custom select */}
                  <div
                    className="relative group cursor-pointer"
                    id="companyType"
                  >
                    <button
                      onClick={() => {
                        setTypeSelectorClicked((prev) => !prev);
                      }}
                      className="w-full bg-background placeholder:font-semibold focus:outline-none 
                    focus:ring-1 focus:ring-primary rounded-sm p-2 flex items-center justify-between cursor-pointer"
                    >
                      {stageOneState.companyType}
                      <FaChevronDown />
                    </button>
                    {/* options */}
                    <div
                      ref={typedDataRef}
                      className={`absolute top-0 md:-top-[260%] right-0 w-full p-3 md:w-[30%] z-[5] bg-background rounded-sm hidden 
                    flex-col items-center justify-center gap-2 border border-gray-300`}
                      style={{
                        display: typeSelectorClicked ? "flex" : "none",
                      }}
                      onClick={(e) => {
                        handleTypeSelectorChange(e);
                      }}
                    >
                      {updatedTypeOptions.map((option) => {
                        return (
                          <span
                            key={option.value}
                            data-value={option.value}
                            className={`${
                              option.selected ? "bg-gray-200" : "bg-transparent"
                            } 
                              w-full p-1 rounded-sm text-center hover:bg-gray-200`}
                            onClick={handleTypeSelectorChange}
                          >
                            {option.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
              {/* end column 1 */}

              {/* column 2 */}
              <div className="flex flex-col gap-3">
                {/* license */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="companyLicenseDocuments"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Business License Documents (CAC)
                  </label>
                  <span className="text-sm text-gray-400">
                    Upload your company logo to create a personalized, branded
                    experience for your users.
                  </span>
                  <input
                    type="file"
                    onChange={(e) => {
                      setStageTwoState((prev) => ({
                        ...prev,
                        companyLicenseDocuments: e.target.files
                          ? e.target.files[0]
                          : null,
                      }));
                    }}
                    id="companyLicenseDocuments"
                    className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                    placeholder="File upload(image file only)"
                  />
                </div>
                {/* logo */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="companyLogo"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Company Logo Upload
                  </label>
                  <span className="text-sm text-gray-400">
                    Upload your company logo to create a personalized, branded
                    experience for your users.
                  </span>
                  <input
                    type="file"
                    onChange={(e) => {
                      setStageOneState((prev) => ({
                        ...prev,
                        companyLogo: e.target.files ? e.target.files[0] : null,
                      }));
                    }}
                    id="companyLogo"
                    className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                    placeholder="File upload(image file only)"
                  />
                </div>
              </div>
              {/* end column 2 */}
            </div>
          </>
        )}

        {stageNumber === 3 && (
          <>
            {/* header */}
            <div className="">
              <h2 className="font-bold text-lg md:text-xl lg:w-[70%] text-center md:text-start">
                Shipping & Service Configuration
              </h2>
              <p className="text-sm md:text-base lg:w-[50%] text-center md:text-start">
                Set up your shipping zones and delivery options to match your
                business needs.
              </p>
            </div>

            {/* form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {/* colunn 1 */}
              <div className="flex flex-col gap-3">
                {/* shipping Zones */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="shippingZones"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Define shipping zones
                  </label>
                  <span className="text-sm text-gray-400">
                    Select the regions where your company will offer logistics
                    services.
                  </span>
                  {/* custom select */}
                  <div
                    className="relative group cursor-pointer"
                    id="shippingZones"
                  >
                    <button
                      onClick={() => {
                        setShippingSelectorClicked((prev) => !prev);
                      }}
                      className="w-full bg-background placeholder:font-semibold focus:outline-none 
                    focus:ring-1 focus:ring-primary rounded-sm p-2 flex items-center justify-between cursor-pointer"
                    >
                      {stageThreeState.shoppingZones}
                      <FaChevronDown />
                    </button>
                    {/* options */}
                    <div
                      className={`absolute top-0 md:-top-[260%] right-0 w-full p-3 md:w-[30%] z-[5] bg-background rounded-sm hidden 
                    flex-col items-center justify-center gap-2 border border-gray-300`}
                      style={{
                        display: shippingSelcectorClicked ? "flex" : "none",
                      }}
                      onClick={(e) => {
                        handleShippingSelectorChange(e);
                      }}
                    >
                      {updatedShippingOptions.map((option) => {
                        return (
                          <span
                            key={option.value}
                            data-value={option.value}
                            className={`${
                              option.selected ? "bg-gray-200" : "bg-transparent"
                            } 
                              w-full p-1 rounded-sm text-center hover:bg-gray-200`}
                            onClick={handleShippingSelectorChange}
                          >
                            {option.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
                {/* end Shipping Zone */}

                {/* delivery Options */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="shippingZones"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Select supported delivery options
                  </label>
                  <span className="text-sm text-gray-400">
                    Choose the delivery methods available for your customers.
                  </span>
                  {/* custom select */}
                  <div
                    className="relative group cursor-pointer"
                    id="shippingZones"
                  >
                    <button
                      onClick={() => {
                        setDeliveryOptionsSelectorClicked((prev) => !prev);
                      }}
                      className="w-full bg-background placeholder:font-semibold focus:outline-none 
                    focus:ring-1 focus:ring-primary rounded-sm p-2 flex items-center justify-between cursor-pointer"
                    >
                      {stageThreeState.deliveryOptions}
                      <FaChevronDown />
                    </button>
                    {/* options */}
                    <div
                      className={`absolute top-0 md:-top-[260%] right-0 w-full p-3 md:w-[30%] z-[5] bg-background rounded-sm hidden 
                    flex-col items-center justify-center gap-2 border border-gray-300`}
                      style={{
                        display: deliveryOptionsSelectorClicked
                          ? "flex"
                          : "none",
                      }}
                      onClick={(e) => {
                        handleDeliveryOptionsChange(e);
                      }}
                    >
                      {updatedDeliveryOptions.map((option) => {
                        return (
                          <span
                            key={option.value}
                            data-value={option.value}
                            className={`${
                              option.selected ? "bg-gray-200" : "bg-transparent"
                            } 
                              w-full p-1 rounded-sm text-center hover:bg-gray-200`}
                            onClick={handleDeliveryOptionsChange}
                          >
                            {option.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
                {/* end Delivery Option */}
              </div>
              {/* end column 1 */}

              {/* column 2 */}
              <div className="flex flex-col gap-3">
                {/* pricing Model */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="pricingModel"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Pricing Model
                  </label>
                  <span className="text-sm text-gray-400">
                    Choose how you want to calculate delivery charges.
                  </span>

                  {/* custom Select */}
                  <div className="relative group cursor-pointer flex gap-2 flex-col">
                    {updatedPricingModelOptions.map((option, index) => {
                      return (
                        <button
                          key={option.id}
                          className={`w-full bg-background placeholder:font-semibold focus:outline-none 
                             rounded-sm p-2 flex items-center justify-between cursor-pointer`}
                          onClick={() => handleSelectPricingModelOption(index)}
                        >
                          {option.label} pricing
                          {option.selected && (
                            <>
                              <div className="border-4 border-black rounded-full w-[25px] h-[25px] flex flex-col items-center justify-center">
                                <div className="w-[12px] h-[12px] bg-black rounded-full" />
                              </div>
                            </>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {/* end Pricing Model */}

                {/* Additional Services */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="pricingModel"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Additional Services
                  </label>
                  <span className="text-sm text-gray-400">
                    Enable extra services for specific types of shipments.
                  </span>

                  {/* custom Select */}
                  <div className="relative group cursor-pointer flex gap-2 flex-col">
                    {updatedAdditionalServicesOptions.map((option, index) => {
                      return (
                        <button
                          key={option.id}
                          className={`w-full bg-background placeholder:font-semibold focus:outline-none 
                             rounded-sm p-2 flex items-center justify-between cursor-pointer`}
                          onClick={() =>
                            handleSelectAdditionalServicesOption(index)
                          }
                        >
                          {option.label}
                          {option.selected && (
                            <>
                              <div className="border-4 border-black rounded-full w-[25px] h-[25px] flex flex-col items-center justify-center">
                                <div className="w-[12px] h-[12px] bg-black rounded-full" />
                              </div>
                            </>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {/* end Additional Service */}
              </div>
              {/* end column 2 */}
            </div>
          </>
        )}

        {stageNumber === 4 && (
          <>
            {/* header */}
            <div className="">
              <h2 className="font-bold text-lg md:text-xl lg:w-[70%] text-center md:text-start">
                Add Team Members (Initial Staff Setup)
              </h2>
              <p className="text-sm md:text-base lg:w-[70%] text-center md:text-start">
                In this step, the company admin can enter the details of the
                team members who will help manage the logistics platform. This
                is an essential part of setting up an organized, multi-user
                environment within the platform.
              </p>
            </div>

            {/* form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {/* column 1 start */}
              <div className="flex flex-col gap-3">
                {/* name */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="staffName"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Name
                  </label>
                  <span className="text-sm text-gray-400">
                    Full name of the staff member.
                  </span>
                  <input
                    type="text"
                    value={stageFourState.memberName}
                    onChange={(e) => {
                      setStageFourState((prev) => ({
                        ...prev,
                        memberName: e.target.value,
                      }));
                    }}
                    id="StaffName"
                    className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                    placeholder="Enter Staff Name"
                  />
                </div>
                {/* end name */}

                {/* email */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="staffEmail"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Email
                  </label>
                  <span className="text-sm text-gray-400">
                    Unique email for communication and notifications.
                  </span>
                  <input
                    type="text"
                    value={stageFourState.memberEmail}
                    onChange={(e) => {
                      setStageFourState((prev) => ({
                        ...prev,
                        memberEmail: e.target.value,
                      }));
                    }}
                    id="StaffName"
                    className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                    placeholder="Enter Staff Email"
                  />
                </div>
                {/* end email */}

                {/* role */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="pricingModel"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Role
                  </label>
                  <span className="text-sm text-gray-400">
                    This could be an important dropdown with roles such as:
                  </span>
                  {/* custom select */}
                  <div className="relative group cursor-pointer">
                    <button
                      onClick={() => {
                        setRoleSelectorClicked((prev) => !prev);
                      }}
                      className="w-full bg-background placeholder:font-semibold focus:outline-none 
                    focus:ring-1 focus:ring-primary rounded-sm p-2 flex items-center justify-between cursor-pointer"
                    >
                      {stageFourState.memberRole}
                      <FaChevronDown />
                    </button>
                    {/* options */}
                    <div
                      className={`absolute top-0 md:-top-[260%] right-0 w-full p-3 md:w-[30%] z-[5] bg-background rounded-sm hidden 
                    flex-col items-center justify-center gap-2 border border-gray-300`}
                      style={{
                        display: roleSelectorClicked ? "flex" : "none",
                      }}
                    >
                      {updatedRoleOptions.map((option, index) => {
                        return (
                          <span
                            key={option.value}
                            data-value={option.value}
                            className={`${
                              option.selected ? "bg-gray-200" : "bg-transparent"
                            } 
                              w-full p-1 rounded-sm text-center hover:bg-gray-200`}
                            onClick={() => handleRoleOptionSelect(index)}
                          >
                            {option.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
                {/* end role */}
              </div>

              {/* column 1 end */}

              {/* column 2 */}
              <div className="flex flex-col gap-3">
                {/* permissions */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="pricingModel"
                    className=" text-lg md:text-xl font-bold"
                  >
                    Assign Permissions
                  </label>
                  <span className="text-sm text-gray-400">
                    Once the roles are selected, the admin will define the level
                    of access each role has within the platform. This allows the
                    admin to control what each team member can and cannot do,
                    ensuring that sensitive areas (like billing or platform-wide
                    settings) are protected.
                  </span>

                  <div className="flex flex-col gap-2">
                    {updatedPermissionOptions.map((option, index) => {
                      return (
                        <div
                          key={index}
                          className="w-full flex items-center justify-between"
                        >
                          <label
                            htmlFor={option.label}
                            className="text-sm md:text-base"
                          >
                            {option.label}
                          </label>
                          <Toggle
                            checked={option.selected}
                            onChange={() =>
                              handlePermissionOptionsSelect(option.label)
                            }
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* save btn */}
                  <button
                    className="bg-gray-200 text-black px-4 py-2 rounded-sm font-semibold md:text-lg mt-1 w-full md:w-[30%]
                   ml-auto cursor-pointer hover:bg-gray-300 transition-colors duration-200"
                  >
                    Save
                  </button>
                </div>
                {/* permissions end */}
              </div>
              {/* column 2 end */}
            </div>
          </>
        )}

        {stageNumber === 5 && (
          <>
            {/* header */}
            <div className="">
              <h2 className="font-bold text-lg md:text-xl lg:w-[70%] text-center md:text-start">
                Review your setup before proceeding
              </h2>
              <p className="text-sm md:text-base lg:w-[50%] text-center md:text-start">
                Please review the details below and make any necessary changes
                before completing your setup.
              </p>
            </div>

            {/* form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
              {/* col-1 */}
              <div className="flex flex-col gap-3">
                {/* company details */}

                {/* companyName */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="companyName" className=" text-lg font-bold">
                    Company Name
                  </label>
                  <div className="w-full flex items-center gap-2">
                    <input
                      type="text"
                      id="companyName"
                      value={stageOneState.companyName}
                      onChange={(e) => {
                        setStageOneState((prev) => ({
                          ...prev,
                          companyName: e.target.value,
                        }));
                      }}
                      disabled
                      className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                      placeholder="(Required field)"
                    />
                    <div className="group cursor-pointer relative">
                      <FaPen className="text-sm" />
                      {/* tooltip */}
                      <span
                        className="bg-primary text-white text-xs p-1 rounded-sm absolute -top-[175%] transition-all duration-300
                        opacity-0 group-hover:opacity-100 font-semibold"
                      >
                        edit
                      </span>
                    </div>
                  </div>
                </div>
                {/* end companyName */}

                {/* companyType */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="companyType" className=" text-lg  font-bold">
                    Company Type
                  </label>
                  <div className="w-full flex items-center gap-2">
                    <button
                      onClick={() => {
                        setTypeSelectorClicked((prev) => !prev);
                      }}
                      className="w-full bg-background placeholder:font-semibold focus:outline-none 
                    focus:ring-1 focus:ring-primary rounded-sm p-2 flex items-center justify-between cursor-pointer"
                    >
                      {stageOneState.companyType}
                    </button>
                    <div className="group cursor-pointer relative">
                      <FaPen className="text-sm" />
                      {/* tooltip */}
                      <span
                        className="bg-primary text-white text-xs p-1 rounded-sm absolute -top-[175%] transition-all duration-300
                        opacity-0 group-hover:opacity-100 font-semibold"
                      >
                        edit
                      </span>
                    </div>
                  </div>
                </div>
                {/* end CompanyType */}

                {/* companyLogo */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="companyLogo" className=" text-lg font-bold">
                    Company Logo Upload
                  </label>
                  <div className="w-full flex items-center gap-2">
                    <input
                      type="file"
                      id="companyLogo"
                      onChange={(e) => {
                        setStageOneState((prev) => ({
                          ...prev,
                          companyLogo: e.target.files
                            ? e.target.files[0]
                            : null,
                        }));
                      }}
                      disabled
                      className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                      placeholder="File upload(image file only)"
                    />
                    <div className="group cursor-pointer relative">
                      <FaPen className="text-sm" />
                      {/* tooltip */}
                      <span
                        className="bg-primary text-white text-xs p-1 rounded-sm absolute -top-[175%] transition-all duration-300
                        opacity-0 group-hover:opacity-100 font-semibold"
                      >
                        edit
                      </span>
                    </div>
                  </div>
                </div>
                {/* end companyLogo */}

                {/* business Contact */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contactDetails"
                    className=" text-lg font-bold"
                  >
                    Business Contact Details
                  </label>
                  <div className="w-full flex items-center gap-2">
                    <input
                      type="text"
                      id="contactDetails"
                      value={stageOneState.businessContactDetails}
                      disabled
                      onChange={(e) => {
                        setStageOneState((prev) => ({
                          ...prev,
                          businessContactDetails: e.target.value,
                        }));
                      }}
                      className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                      placeholder="Phone or Email"
                    />
                    <div className="group cursor-pointer relative">
                      <FaPen className="text-sm" />
                      {/* tooltip */}
                      <span
                        className="bg-primary text-white text-xs p-1 rounded-sm absolute -top-[175%] transition-all duration-300
                        opacity-0 group-hover:opacity-100 font-semibold"
                      >
                        edit
                      </span>
                    </div>
                  </div>
                </div>
                {/* end Business Contact */}
              </div>
              {/* end col-1 */}

              {/* col-2 */}
              <div className="flex flex-col gap-3">
                {/* businessRegNo */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="companyRegNumber"
                    className=" text-lg font-bold"
                  >
                    Business Registration Number
                  </label>
                  <div className="w-full flex items-center gap-2">
                    <input
                      type="text"
                      disabled
                      value={stageTwoState.companyRegNumber}
                      onChange={(e) => {
                        setStageTwoState((prev) => ({
                          ...prev,
                          companyRegNumber: e.target.value,
                        }));
                      }}
                      id="companyRegNumber"
                      className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                      placeholder="(Required field)"
                    />
                    <div className="group cursor-pointer relative">
                      <FaPen className="text-sm" />
                      {/* tooltip */}
                      <span
                        className="bg-primary text-white text-xs p-1 rounded-sm absolute -top-[175%] transition-all duration-300
                        opacity-0 group-hover:opacity-100 font-semibold"
                      >
                        edit
                      </span>
                    </div>
                  </div>
                </div>
                {/* businessRegNo */}

                {/* businessLiense */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="companyLicenseDocuments"
                    className=" text-lg font-bold"
                  >
                    Business License Documents (CAC)
                  </label>
                  <div className="w-full flex items-center gap-2">
                    <input
                      type="file"
                      disabled
                      onChange={(e) => {
                        setStageTwoState((prev) => ({
                          ...prev,
                          companyLicenseDocuments: e.target.files
                            ? e.target.files[0]
                            : null,
                        }));
                      }}
                      id="companyLicenseDocuments"
                      className="w-full bg-background placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-primary rounded-sm p-2"
                      placeholder="File upload(image file only)"
                    />
                    <div className="group cursor-pointer relative">
                      <FaPen className="text-sm" />
                      {/* tooltip */}
                      <span
                        className="bg-primary text-white text-xs p-1 rounded-sm absolute -top-[175%] transition-all duration-300
                        opacity-0 group-hover:opacity-100 font-semibold"
                      >
                        edit
                      </span>
                    </div>
                  </div>
                </div>
                {/* endBusiness License */}

                {/* shipping  */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="shippingZones" className=" text-lg font-bold">
                    Define shipping zones
                  </label>
                  <div
                    className="w-full flex items-center gap-2"
                    id="shippingZones"
                  >
                    <button
                      onClick={() => {
                        setShippingSelectorClicked((prev) => !prev);
                      }}
                      className="w-full bg-background placeholder:font-semibold focus:outline-none 
                    focus:ring-1 focus:ring-primary rounded-sm p-2 flex items-center justify-between cursor-pointer"
                    >
                      {stageThreeState.shoppingZones}
                    </button>
                    <div className="group cursor-pointer relative">
                      <FaPen className="text-sm" />
                      {/* tooltip */}
                      <span
                        className="bg-primary text-white text-xs p-1 rounded-sm absolute -top-[175%] transition-all duration-300
                        opacity-0 group-hover:opacity-100 font-semibold"
                      >
                        edit
                      </span>
                    </div>
                  </div>
                </div>
                {/* end Shipping Zone */}

                {/* deliveryOption */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="" className=" text-lg font-bold">
                    Select supported delivery options
                  </label>
                  <div className="w-full flex items-center gap-2" id="">
                    <button
                      onClick={() => {
                        setDeliveryOptionsSelectorClicked((prev) => !prev);
                      }}
                      className="w-full bg-background placeholder:font-semibold focus:outline-none 
                    focus:ring-1 focus:ring-primary rounded-sm p-2 flex items-center justify-between cursor-pointer"
                    >
                      {stageThreeState.deliveryOptions}
                    </button>
                    <div className="group cursor-pointer relative">
                      <FaPen className="text-sm" />
                      {/* tooltip */}
                      <span
                        className="bg-primary text-white text-xs p-1 rounded-sm absolute -top-[175%] transition-all duration-300
                        opacity-0 group-hover:opacity-100 font-semibold"
                      >
                        edit
                      </span>
                    </div>
                  </div>
                </div>
                {/* end Delivery option */}
              </div>
              {/* end-col-2 */}

              {/* col-3 */}
              <div className="flex flex-col gap-3 self-center">
                {/* pricing Model */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="pricingModel" className=" text-lg font-bold">
                    Pricing Model
                  </label>
                  <div className="w-full flex items-center gap-2">
                    <button
                      className={`w-full bg-background placeholder:font-semibold focus:outline-none 
                          rounded-sm p-2 flex items-center justify-between cursor-pointer`}
                    >
                      {stageThreeState.pricingModel} pricing
                      <div className="border-4 border-black rounded-full w-[25px] h-[25px] flex flex-col items-center justify-center">
                        <div className="w-[12px] h-[12px] bg-black rounded-full" />
                      </div>
                    </button>
                    <div className="group cursor-pointer relative">
                      <FaPen className="text-sm" />
                      {/* tooltip */}
                      <span
                        className="bg-primary text-white text-xs p-1 rounded-sm absolute -top-[175%] transition-all duration-300
                        opacity-0 group-hover:opacity-100 font-semibold"
                      >
                        edit
                      </span>
                    </div>
                  </div>
                </div>
                {/* end Pricing Model */}

                {/* additional Services */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="pricingModel" className=" text-lg font-bold">
                    Additional Services
                  </label>
                  <div className="w-full flex items-center gap-2">
                    <button
                      className={`w-full bg-background placeholder:font-semibold focus:outline-none 
                             rounded-sm p-2 flex items-center justify-between cursor-pointer`}
                    >
                      {stageThreeState.additionalServices}
                      <div className="border-4 border-black rounded-full w-[25px] h-[25px] flex flex-col items-center justify-center">
                        <div className="w-[12px] h-[12px] bg-black rounded-full" />
                      </div>
                    </button>

                    <div className="group cursor-pointer relative">
                      <FaPen className="text-sm" />
                      {/* tooltip */}
                      <span
                        className="bg-primary text-white text-xs p-1 rounded-sm absolute -top-[175%] transition-all duration-300
                        opacity-0 group-hover:opacity-100 font-semibold"
                      >
                        edit
                      </span>
                    </div>
                  </div>
                </div>
                {/* end Additional Services */}

                <button
                  className="bg-gray-200 text-black px-4 py-2 rounded-sm font-semibold md:text-lg mt-1 w-full md:w-fit
                   ml-auto cursor-pointer hover:bg-gray-300 transition-colors duration-200 self-end"
                >
                  Completed
                </button>
              </div>
              {/* end-col-3 */}
            </div>
          </>
        )}
      </BoxLayout>
    </>
  );
}

export default StageControl;
