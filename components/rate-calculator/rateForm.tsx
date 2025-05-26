"use client";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import Image from "next/image";
function RateForm() {
  const [formData, setFormData] = useState({
    pickupLocation: "",
    dropLocation: "",
    productWeight: "",
    productDimension: "",
    serviceType: "standard",
    additional: "insurance",
  });

  const [error, setError] = useState({
    pickupLocation: "",
    dropLocation: "",
    productWeight: "",
    productDimension: "",
  });

  const [showRate, setShowRate] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  function validateForm(): boolean {
    if (
      formData.pickupLocation === "" ||
      formData.dropLocation === "" ||
      formData.productWeight === "" ||
      formData.productDimension === ""
    ) {
      setError((prev) => ({
        ...prev,
        pickupLocation: "Please enter both pickup and drop locations",
        dropLocation: "Please enter both pickup and drop locations",
        productWeight: "Please enter both product weight and dimension",
        productDimension: "Please enter both product weight and dimension",
      }));
      return false;
    }

    setError((prev) => ({
      ...prev,
      pickupLocation: "",
      dropLocation: "",
      productWeight: "",
      productDimension: "",
    }));

    return true;
  }

  function handleSubmit(
    e: React.FormEvent<HTMLButtonElement> | React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    if (validateForm()) {
      setShowRate(true);
    }
    console.log("Form submitted");
  }
  return (
    <>
      <form
        onSubmit={(e) => handleSubmit(e)}
        className="w-full flex flex-col gap-5"
      >
        {/* location inputs */}
        <div className="w-full flex flex-col gap-5 md:flex-row md:gap-3">
          <div className="w-full flex flex-col gap-2 md:w-1/2">
            <label
              htmlFor="pickup-location"
              className="text-shade-gray/80 font-semibold"
            >
              Pickup Location
            </label>
            <input
              type="text"
              name="pickup-location"
              value={formData.pickupLocation}
              onChange={(e) =>
                setFormData({ ...formData, pickupLocation: e.target.value })
              }
              className="w-full border border-shade-gray/50 rounded-md p-2 
              focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {error.pickupLocation && (
              <p className="text-red-500 text-sm">{error.pickupLocation}</p>
            )}
          </div>
          <div className="w-full flex flex-col gap-2 md:w-1/2">
            <label
              htmlFor="drop-location"
              className="text-shade-gray/80 font-semibold"
            >
              Drop Location
            </label>
            <input
              type="text"
              name="drop-location"
              value={formData.dropLocation}
              onChange={(e) =>
                setFormData({ ...formData, dropLocation: e.target.value })
              }
              className="w-full border border-shade-gray/50 rounded-md p-2 
              focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {error.dropLocation && (
              <p className="text-red-500 text-sm">{error.dropLocation}</p>
            )}
          </div>
        </div>
        {/* product features */}
        <div className="w-full flex flex-col gap-5 md:flex-row md:gap-3">
          <div className="w-full flex flex-col gap-2 md:w-1/2">
            <label
              htmlFor="product-weight"
              className="text-shade-gray/80 font-semibold"
            >
              Weight
            </label>
            <input
              type="number"
              name="product-weight"
              placeholder="kg/lb"
              value={formData.productWeight}
              onChange={(e) =>
                setFormData({ ...formData, productWeight: e.target.value })
              }
              className="w-full border border-shade-gray/50 rounded-md p-2 
              focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {error.productWeight && (
              <p className="text-red-500 text-sm">{error.productWeight}</p>
            )}
          </div>

          <div className="w-full flex flex-col gap-2 md:w-1/2">
            <label
              htmlFor="product-dimension"
              className="text-shade-gray/80 font-semibold"
            >
              Dimension/Volume
            </label>
            <input
              type="number"
              name="product-dimension"
              placeholder="cm/in"
              value={formData.productDimension}
              onChange={(e) =>
                setFormData({ ...formData, productDimension: e.target.value })
              }
              className="w-full border border-shade-gray/50 rounded-md p-2 
              focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {error.productDimension && (
              <p className="text-red-500 text-sm">{error.productDimension}</p>
            )}
          </div>
        </div>
        {/* additional inputs */}
        <div className="w-full flex flex-col gap-5 md:flex-row md:gap-3">
          <div className="w-full flex flex-col gap-2 md:w-1/2">
            <label
              htmlFor="service-type"
              className="text-shade-gray/80 font-semibold"
            >
              Service Type
            </label>
            <select
              name="service-type"
              id="service-type"
              value={formData.serviceType}
              onChange={(e) =>
                setFormData({ ...formData, serviceType: e.target.value })
              }
              className="w-full border border-shade-gray/50 rounded-md p-2 
              focus:outline-none focus:ring-2 focus:ring-primary text-shade-gray/80"
            >
              <option value="standard">Standard</option>
              <option value="express">Express</option>
              <option value="priority">Priority</option>
            </select>
          </div>

          <div className="w-full flex flex-col gap-2 md:w-1/2">
            <label
              htmlFor="additional-options"
              className="text-shade-gray/80 font-semibold"
            >
              Additional Options
            </label>
            <select
              name="additional-options"
              id="additional-options"
              value={formData.additional}
              onChange={(e) =>
                setFormData({ ...formData, additional: e.target.value })
              }
              className="w-full border border-shade-gray/50 rounded-md p-2 
              focus:outline-none focus:ring-2 focus:ring-primary text-shade-gray/80"
            >
              <option value="insurance">Insurance</option>
              <option value="tracking">Tracking</option>
              <option value="signature">Signature</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="bg-primary text-white w-full md:w-fit px-6 py-2 text-sm hover:bg-primary/90 transition-all duration-300 cursor-pointer"
        >
          Calculate Rate
        </button>
      </form>

      {showRate && (
        <div className="w-full flex flex-col gap-5 md:flex-row items-center md:items-start md:justify-between mt-4">
          {/* summary */}
          <div className="w-full flex flex-col gap-2 md:w-1/2">
            <h2 className="font-semibold text-shade-gray/80">Summary</h2>
            <div className="w-full flex flex-col gap-1">
              <span className="flex items-center justify-between">
                Pickup Location:{" "}
                <span className="font-semibold">{formData.pickupLocation}</span>
              </span>
              <span className="flex items-center justify-between">
                Drop Location:{" "}
                <span className="font-semibold">{formData.dropLocation}</span>
              </span>
              <span className="flex items-center justify-between">
                Weight:{" "}
                <span className="font-semibold">
                  {formData.productWeight} kg/lb
                </span>
              </span>
              <span className="flex items-center justify-between">
                Dimension:{" "}
                <span className="font-semibold">
                  {formData.productDimension} cm/in
                </span>
              </span>
              <span className="flex items-center justify-between">
                Service Type:{" "}
                <span className="font-semibold">{formData.serviceType}</span>
              </span>
              <span className="flex items-center justify-between">
                Additional Options:{" "}
                <span className="font-semibold">{formData.additional}</span>
              </span>
            </div>
          </div>

          {/* rate detials */}
          <div className="w-full flex flex-col gap-2 md:w-1/2">
            <h2 className="font-semibold text-shade-gray/80">Rate Details</h2>
            <div className="w-full flex flex-col gap-3">
              <span className="flex items-center justify-between">
                Base Rate: <span className="">₦1,000,000</span>
              </span>
              <span className="flex items-center justify-between">
                Additional Charges: <span className="">₦1,000</span>
              </span>
              <span className="flex items-center justify-between text-lg font-bold">
                Total: <span className="">₦1,001,000</span>
              </span>
              <button
                onClick={() => setShowConfirmation(true)}
                className="self-end bg-primary text-white w-full md:w-fit px-6 py-2 text-sm 
              hover:bg-primary/90 transition-all duration-300 cursor-pointer"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div
            className={`${
              showConfirmation ? "scale-105" : "scale-95"
            } bg-background rounded-md flex flex-col items-center justify-center gap-5 w-full md:w-[30%] p-5 transition-all duration-300 ease-in-out`}
          >
            <div className="w-full flex items-end">
              <span
                onClick={() => setShowConfirmation(false)}
                className="ml-auto border border-shade-gray/50 rounded-full p-2 w-fit cursor-pointer"
              >
                <IoMdClose />
              </span>
            </div>

            <div className="w-full flex flex-col items-center">
              <Image
                alt="checkmark"
                src={"/done.png"}
                width={200}
                height={200}
                className="object-cover"
              />
              <h2 className="font-bold text-lg md:text-2xl">
                Booked Successfully
              </h2>
              <p className="tracking-wide text-center md:text-lg text-shade-gray">
                {" "}
                You have successfully paid into the System. Wait for
                Notification for the next action.
              </p>
            </div>

            <button
              onClick={() => setShowConfirmation(false)}
              className="bg-primary text-white w-full px-6 py-2 text-sm 
              hover:bg-primary/90 transition-all duration-300 cursor-pointer rounded-md"
            >
              Go To Wallet
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default RateForm;
