import { TiArrowSortedDown } from "react-icons/ti";
import { HiOutlineDotsVertical } from "react-icons/hi";

interface TableProps<T> {
  data: T[];
  columnOrder: Array<keyof T & string>;
  actions?: boolean;
  type?: string;
}

const Table = <T extends { id: number }>({
  data,
  columnOrder,
  actions = false,
  type = "tickets",
}: TableProps<T>) => {
  const getHeaderLabel = (key: string) => {
    if (type === "tickets") {
      switch (key) {
        case "createdAt":
          return "Date";
        case "ticketId":
          return "Ticket ID";
        case "status":
          return (
            <span className="flex items-center gap-1">
              Status
              <TiArrowSortedDown className="text-primary text-lg" />
            </span>
          );
        default:
          return key.replace(/_/g, " ");
      }
    } else if (type === "payments") {
      switch (key) {
        case "createdAt":
          return "Date";
        case "method":
          return "Payment Method";
        case "transactionID":
          return "Transaction ID";
        case "status":
          return (
            <span className="flex items-center gap-1">
              Status
              <TiArrowSortedDown className="text-primary text-lg" />
            </span>
          );
        default:
          return key.replace(/_/g, " ");
      }
    }
    return key;
  };

  const renderCellContent = (key: string, value: any) => {
    if (key === "status") {
      let color = "text-gray-500";

      if (type === "tickets") {
        color = value === "Open" ? "text-yellow-500" : "text-green-500";
      } else if (type === "payments") {
        if (value === "Pending") color = "text-yellow-500";
        else if (value === "Successful") color = "text-green-500";
        else color = "text-red-500";
      }

      return (
        <span className={`px-2 py-1 rounded-full text-sm ${color}`}>
          {String(value)}
        </span>
      );
    }

    return String(value);
  };

  return (
    <div className="w-full overflow-x-auto rounded-lg">
      <table className="w-full min-w-full">
        <thead className="bg-[#FFF8F5]">
          <tr>
            {columnOrder.map((key) => (
              <th
                key={key}
                className="px-6 py-4 text-left text-sm font-semibold text-primary capitalize"
              >
                {getHeaderLabel(key)}
              </th>
            ))}
            {actions && (
              <th className="px-6 py-4 text-left text-sm font-semibold text-primary capitalize">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white">
          {data.map((item) => (
            <tr
              key={item.id}
              className="hover:bg-shade-gray/5 duration-150 ease-in-out"
            >
              {columnOrder.map((key) => (
                <td
                  key={`${item.id}-${key}`}
                  className="px-6 py-4 text-sm text-shade-gray whitespace-nowrap"
                >
                  {renderCellContent(key, item[key])}
                </td>
              ))}
              {actions && (
                <td className="px-6 py-4 text-sm text-shade-gray whitespace-nowrap">
                  <button className="text-shade-gray cursor-pointer">
                    <HiOutlineDotsVertical className="text-shade-gray text-xl" />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
