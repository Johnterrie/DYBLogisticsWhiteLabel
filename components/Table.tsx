import { TiArrowSortedDown } from "react-icons/ti";
import { HiOutlineDotsVertical } from "react-icons/hi";

interface TableProps<T> {
  data: T[];
  columnOrder: Array<keyof T & string>;
  actions?: boolean;
}

const Table = <T extends { id: number }>({
  data,
  columnOrder,
  actions = false,
}: TableProps<T>) => {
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
                {key === "createdAt" ? (
                  "Date"
                ) : key === "ticketId" ? (
                  "Ticket ID"
                ) : key === "status" ? (
                  <span className="flex items-center gap-1">
                    Status
                    <TiArrowSortedDown className="text-primary text-lg" />
                  </span>
                ) : (
                  key.replace(/_/g, " ")
                )}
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
                  {key === "status" ? (
                    <span
                      className={`px-2 py-1 rounded-full text-sm ${
                        String(item[key]) === "Open"
                          ? "text-yellow-500"
                          : "text-green-500"
                      }`}
                    >
                      {String(item[key])}
                    </span>
                  ) : (
                    String(item[key])
                  )}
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
