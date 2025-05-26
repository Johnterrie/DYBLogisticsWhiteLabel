"use client";
import { PiTicketBold } from "react-icons/pi";
import { MdSupportAgent } from "react-icons/md";
import { useState } from "react";
import NewTicket from "./NewTicket";
function SupportControls() {
  const [isNewTicket, setIsNewTicket] = useState(false);
  return (
    <>
      <div className="w-full flex items-center gap-3">
        <button
          onClick={() => setIsNewTicket(true)}
          className="bg-transparent border border-primary text-primary text-sm px-4 py-2 rounded-md 
        flex items-center gap-3 hover:bg-primary hover:text-white duration-150 ease-in-out cursor-pointer"
        >
          <PiTicketBold className="text-xl" />
          New Ticket
        </button>
        <button
          className="bg-primary text-white px-4 py-2 rounded-md flex items-center gap-3 
        hover:bg-primary/80 duration-150 ease-in-out cursor-pointer"
        >
          <MdSupportAgent className="text-xl" />
          Live Chat
        </button>
      </div>
      {isNewTicket && <NewTicket setIsNewTicket={setIsNewTicket} />}
    </>
  );
}

export default SupportControls;
