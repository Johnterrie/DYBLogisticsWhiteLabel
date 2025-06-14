function GetStarted() {
  return (
    <>
      {/*welcome header */}
      <div className="flex flex-col gap-2">
        <h2 className="font-bold text-lg md:text-xl lg:w-[70%] text-center md:text-start">
          Welcome to DYB Logistics! Let’s Get Your Logistics Business Set Up
        </h2>
        <p className="text-sm md:text-base lg:w-[50%] text-center md:text-start">
          Before accessing your dashboard, we need to set up a few key details
          about your company. This will help you get started quickly and
          efficiently.
        </p>
      </div>
      {/* feats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <h3 className="font-bold">Customize your company branding</h3>
            <p>
              Upload your logo, choose brand colors, and personalize the look of
              your platform to match your company’s identity.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-bold">Set up shipping zones & pricing</h3>
            <p>
              Choose regions for service coverage (Domestic, International,
              Regional). Configure shipping options (Express, Standard,
              Same-Day). Set up price rules based on weight or distance.
            </p>
          </div>
        </div>

        {/* column 2 */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <h3 className="font-bold">Configure payment & billing options</h3>
            <p>
              Choose your preferred payment gateways (Stripe, PayPal, Bank
              Transfer). Set up payout frequency (Daily, Weekly, Monthly).
              Configure tax rates, service fees, and transaction charges.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-bold">Add team members & manage permissions</h3>
            <p>
              Invite users to your platform and assign them specific roles
              (Admin, Support, Finance, Operations). Define permissions for each
              role to control access to sensitive data and features. Assign
              administrative access to key staff members.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default GetStarted;
