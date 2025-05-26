import { FaPaperclip } from "react-icons/fa";
import { useState } from "react";

interface NewTicketProps {
  setIsNewTicket: (isNewTicket: boolean) => void;
}

function NewTicket({ setIsNewTicket }: NewTicketProps) {
  const [formData, setFormData] = useState({
    subject: "",
    description: "",
    attachment: null,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);
  };
  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-[50] flex items-center justify-center p-3">
        <div className="w-full h-fit md:max-w-[30%] bg-white rounded-md p-5 flex flex-col gap-5">
          <h1 className="text-lg md:text-xl font-semibold text-center">
            New Ticket Form
          </h1>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="Enter Name"
                className="w-full border border-shade-gray/40 rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="description">Description</label>
              <textarea
                name="description"
                placeholder="Enter Description"
                rows={5}
                className="w-full border border-shade-gray/40 rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-primary"
              ></textarea>
            </div>

            <div className="flex flex-col gap-2 relative">
              <label htmlFor="attachment">Attachment</label>
              <input
                type="file"
                name="attachment"
                placeholder="Attach File"
                className="w-full border border-shade-gray/40 rounded-md p-2 focus:outline-none"
              />
              <FaPaperclip className="absolute right-2 top-[60%]" />
            </div>

            {/* buttons */}
            <div className="w-full flex items-center justify-between gap-3">
              <button
                onClick={() => setIsNewTicket(false)}
                className="bg-transparent text-primary border border-primary px-4 py-2 rounded-md w-1/2 hover:bg-primary hover:text-white duration-150 ease-in-out"
              >
                Cancel
              </button>
              <button className="bg-primary text-white px-4 py-2 rounded-md w-1/2 hover:bg-primary/80 duration-150 ease-in-out">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default NewTicket;
