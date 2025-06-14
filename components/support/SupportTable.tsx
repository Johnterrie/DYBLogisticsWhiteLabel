"use client";
import { useState, useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import Table from "../Table";

type faq = {
  question: string;
  answer: string;
  isOpen: boolean;
};
function SupportTable() {
  const [activeTab, setActiveTab] = useState("faq");
  const [activeFaq, setActiveFaq] = useState("general");
  const [currentFaqData, setCurrentFaqData] = useState<faq[]>([]);

  const handleFaqOpen = (index: number) => {
    const updatedFaqData = [...currentFaqData];
    const changeState = updatedFaqData.map((item, i) => {
      if (i === index) {
        return { ...item, isOpen: !item.isOpen };
      } else {
        return { ...item, isOpen: false };
      }
    });
    setCurrentFaqData(changeState);
  };

  const generalFaq = [
    {
      question: "How do I track my shipment?",
      answer:
        "You can track your shipment by clicking on the 'Track Shipment' button on the homepage.",
      isOpen: false,
    },
    {
      question: "How do I fund my Wallet?",
      answer:
        "You can fund your wallet by clicking on the 'Fund Wallet' button in your dashboard and following the payment instructions. We accept bank transfers, cards and other payment methods.",
      isOpen: false,
    },
    {
      question: "How do I list my business for sale?",
      answer:
        "You can list your business for sale by clicking on the 'List Business' button in your dashboard and following the instructions.",
      isOpen: false,
    },
    {
      question: "what documents are required for KYC Verification?",
      answer:
        "You need to provide a valid government-issued ID (National ID, Driver's License, or International Passport), proof of address (utility bill not older than 3 months), and a clear selfie photo holding your ID for KYC verification.",
      isOpen: false,
    },
    {
      question: "How do I update my company details?",
      answer:
        "You can update your company details by clicking on the 'Update Company Details' button in your dashboard and following the instructions.",
      isOpen: false,
    },
    {
      question: "What should I do if shipment is Delayed?",
      answer:
        "If your shipment is delayed, please contact our customer support team for assistance. We will do our best to resolve the issue.",
      isOpen: false,
    },
  ];

  const bookingFaq = [
    {
      question: "How do I book a shipment?",
      answer:
        "You can book a shipment by clicking on the 'Book Shipment' button in your dashboard and following the instructions.",
      isOpen: false,
    },
    {
      question: "How do I cancel a shipment?",
      answer:
        "You can cancel a shipment by clicking on the 'Cancel Shipment' button in your dashboard and following the instructions.",
      isOpen: false,
    },
    {
      question: "How do I track my shipment?",
      answer:
        "You can track your shipment by clicking on the 'Track Shipment' button in your dashboard.",
      isOpen: false,
    },
    {
      question: "Can I change the delivery address after booking?",
      answer:
        "Yes, you can change the delivery address after booking. Please contact our customer support team for assistance.",
      isOpen: false,
    },
    {
      question: "Can I cancel a booking anytime?",
      answer:
        "Yes, you can cancel a booking anytime. Please contact our customer support team for assistance.",
      isOpen: false,
    },
  ];

  const paymentFaq = [
    {
      question: "How do I pay for my shipment?",
      answer:
        "You can pay for your shipment by clicking on the 'Pay for Shipment' button in your dashboard and following the instructions.",
      isOpen: false,
    },
    {
      question: "How do I refund my shipment?",
      answer:
        "You can refund your shipment by clicking on the 'Refund Shipment' button in your dashboard and following the instructions.",
      isOpen: false,
    },
    {
      question: "How do I dispute a payment?",
      answer:
        "You can dispute a payment by clicking on the 'Dispute Payment' button in your dashboard and following the instructions.",
      isOpen: false,
    },
    {
      question: "How do I change my payment method?",
      answer:
        "You can change your payment method by clicking on the 'Change Payment Method' button in your dashboard and following the instructions.",
      isOpen: false,
    },
  ];

  const accountFaq = [
    {
      question: "How do I change my password?",
      answer:
        "You can change your password by clicking on the 'Change Password' button in your dashboard and following the instructions.",
      isOpen: false,
    },
    {
      question: "How do I change my email?",
      answer:
        "You can change your email by clicking on the 'Change Email' button in your dashboard and following the instructions.",
      isOpen: false,
    },
    {
      question: "How do I change my profile picture?",
      answer:
        "You can change your profile picture by clicking on the 'Change Profile Picture' button in your dashboard and following the instructions.",
      isOpen: false,
    },
  ];

  const technicalSupportFaq = [
    {
      question: "How do I contact technical support?",
      answer:
        "You can contact technical support by clicking on the 'Contact Technical Support' button in your dashboard and following the instructions.",
      isOpen: false,
    },
    {
      question: "How do I report a bug?",
      answer:
        "You can report a bug by clicking on the 'Report Bug' button in your dashboard and following the instructions.",
      isOpen: false,
    },
    {
      question: "How do I update my account?",
      answer:
        "You can update your account by clicking on the 'Update Account' button in your dashboard and following the instructions.",
      isOpen: false,
    },
  ];

  const submittedTickets = [
    {
      id: 1,
      ticketId: "#TCK-123-343",
      status: "Open",
      subject: "Payment Issue",
      createdAt: "2025-04-23",
    },
    {
      id: 2,
      ticketId: "#TCK-123-344",
      status: "Resolved",
      subject: "Shipment Delay",
      createdAt: "2024-04-24",
    },
    {
      id: 3,
      ticketId: "#TCK-123-345",
      status: "Open",
      subject: "Customer Inquiry",
      createdAt: "2024-04-25",
    },
    {
      id: 4,
      ticketId: "#TCK-123-346",
      status: "Resolved",
      subject: "Refund Request",
      createdAt: "2024-04-26",
    },
    {
      id: 5,
      ticketId: "#TCK-123-347",
      status: "Open",
      subject: "Product Return",
      createdAt: "2024-04-27",
    },
    {
      id: 6,
      ticketId: "#TCK-123-348",
      status: "Resolved",
      subject: "Account Suspension",
      createdAt: "2024-04-28",
    },
    {
      id: 7,
      ticketId: "#TCK-123-349",
      status: "Open",
      subject: "Service Interruption",
      createdAt: "2024-04-29",
    },
    {
      id: 8,
      ticketId: "#TCK-123-350",
      status: "Resolved",
      subject: "Technical Support",
      createdAt: "2024-04-30",
    },
    {
      id: 9,
      ticketId: "#TCK-123-351",
      status: "Open",
      subject: "Feature Request",
      createdAt: "2024-05-01",
    },
  ];

  useEffect(() => {
    if (activeFaq === "general") {
      setCurrentFaqData(generalFaq);
    } else if (activeFaq === "booking") {
      setCurrentFaqData(bookingFaq);
    } else if (activeFaq === "payment") {
      setCurrentFaqData(paymentFaq);
    } else if (activeFaq === "account") {
      setCurrentFaqData(accountFaq);
    } else if (activeFaq === "technical-support") {
      setCurrentFaqData(technicalSupportFaq);
    }
  }, [activeFaq]);
  return (
    <>
      <div className="w-full flex flex-col gap-5">
        <div className="w-[15%]">
          <div className="w-full flex items-center gap-3">
            <button
              onClick={() => setActiveTab("faq")}
              className={`w-fit ${
                activeTab === "faq"
                  ? "text-primary border-primary"
                  : "text-shade-gray/80 border-b-transparent"
              } cursor-pointer border-b-2 duration-150 ease-in-out text-sm whitespace-nowrap`}
            >
              FAQ
            </button>
            <button
              onClick={() => setActiveTab("submitted-tickets")}
              className={`w-fit ${
                activeTab === "submitted-tickets"
                  ? "text-primary border-primary"
                  : "text-shade-gray/80 border-b-transparent"
              } cursor-pointer border-b-2 duration-150 ease-in-out text-sm whitespace-nowrap`}
            >
              Submitted Tickets
            </button>
          </div>
        </div>

        {/* table */}
        {/* faq */}
        {activeTab === "faq" && (
          <div className="w-full flex flex-col gap-5">
            {/* tabs */}
            <div className="w-full flex items-center gap-3 flex-wrap">
              <button
                onClick={() => setActiveFaq("general")}
                className={`w-fit ${
                  activeFaq === "general"
                    ? "bg-primary text-white border-none"
                    : "bg-transparent text-primary border border-primary"
                } cursor-pointer duration-150 ease-in-out text-sm px-4 py-2 rounded-md hover:bg-primary hover:text-white`}
              >
                General
              </button>
              <button
                onClick={() => setActiveFaq("booking")}
                className={`w-fit ${
                  activeFaq === "booking"
                    ? "bg-primary text-white border-none"
                    : "bg-transparent text-primary border border-primary"
                } cursor-pointer duration-150 ease-in-out text-sm px-4 py-2 rounded-md hover:bg-primary hover:text-white`}
              >
                Booking
              </button>
              <button
                onClick={() => setActiveFaq("payment")}
                className={`w-fit ${
                  activeFaq === "payment"
                    ? "bg-primary text-white border-none"
                    : "bg-transparent text-primary border border-primary"
                } cursor-pointer duration-150 ease-in-out text-sm px-4 py-2 rounded-md hover:bg-primary hover:text-white`}
              >
                Payment
              </button>
              <button
                onClick={() => setActiveFaq("account")}
                className={`w-fit ${
                  activeFaq === "account"
                    ? "bg-primary text-white border-none"
                    : "bg-transparent text-primary border border-primary"
                } cursor-pointer duration-150 ease-in-out text-sm px-4 py-2 rounded-md hover:bg-primary hover:text-white`}
              >
                Account
              </button>
              <button
                onClick={() => setActiveFaq("technical-support")}
                className={`w-fit ${
                  activeFaq === "technical-support"
                    ? "bg-primary text-white border-none"
                    : "bg-transparent text-primary border border-primary"
                } cursor-pointer duration-150 ease-in-out text-sm px-4 py-2 rounded-md hover:bg-primary hover:text-white`}
              >
                Technical Support
              </button>
            </div>

            {/* tables */}

            <div className="w-full md:w-[65%] flex flex-col gap-5">
              {currentFaqData.map((item, index) => (
                <div
                  key={index}
                  onClick={() => handleFaqOpen(index)}
                  className="w-full flex flex-col gap-2 border border-shade-gray/50 rounded-md p-3 group cursor-pointer"
                >
                  <header className="flex items-center justify-between">
                    <h1 className="text-shade-gray hover:duration-150 ease-in-out md:text-lg group-hover:text-black">
                      {item.question}
                    </h1>
                    <IoIosArrowDown
                      className={`text-lg md:text-xl transform transition-transform duration-300 ${
                        item.isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </header>
                  <div
                    className={`${
                      item.isOpen
                        ? "max-h-[500px] opacity-100"
                        : "max-h-0 opacity-0"
                    } overflow-hidden transition-all duration-300 ease-in-out`}
                  >
                    <p className="text-shade-gray pt-2">{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "submitted-tickets" && (
          <div className="w-full flex flex-col gap-5">
            <Table
              data={submittedTickets}
              columnOrder={["createdAt", "ticketId", "subject", "status"]}
              actions={true}
              type="tickets"
            />
          </div>
        )}
      </div>
    </>
  );
}

export default SupportTable;
