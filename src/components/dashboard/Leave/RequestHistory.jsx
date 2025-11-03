import { FaEllipsisV } from "react-icons/fa";

const leaveData = [
  { date: "August 28, 2025", type: "Personal", days: 3, status: "Pending" },
  {
    date: "August 27, 2024",
    type: "Unpaid leave",
    days: 7,
    status: "Rejected",
  },
  {
    date: "November 16, 2023",
    type: "Personal leave",
    days: 9,
    status: "Rejected",
  },
  {
    date: "January 11, 2023",
    type: "Annual leave",
    days: 30,
    status: "Approved",
  },
];

const getStatusStyle = (status) => {
  switch (status) {
    case "Approved":
      return "bg-green-100 text-green-600 px-2 py-1 rounded-full text-sm font-medium";
    case "Rejected":
      return "bg-red-100 text-red-600 px-2 py-1 rounded-full text-sm font-medium";
    case "Pending":
      return "bg-yellow-100 text-yellow-600 px-2 py-1 rounded-full text-sm font-medium";
    default:
      return "bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm font-medium";
  }
};

export default function RequestHistory() {
  return (
    <div className="p-4 bg-white shadow-md rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Request History</h2>
        <a href="#" className="text-blue-500 text-sm hover:underline">
          View more details
        </a>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b text-gray-600 text-sm">
              <th className="py-2 px-3">Date</th>
              <th className="py-2 px-3">Leave type</th>
              <th className="py-2 px-3">No of days</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaveData.map((leave, index) => (
              <tr key={index} className=" hover:bg-gray-50">
                <td className="py-2 px-3">{leave.date}</td>
                <td className="py-2 px-3">{leave.type}</td>
                <td className="py-2 px-3">{leave.days}</td>
                <td className="py-2 px-3">
                  <span className={getStatusStyle(leave.status)}>
                    {leave.status}
                  </span>
                </td>
                <td className="py-2 px-3 text-gray-500 cursor-pointer">
                  <FaEllipsisV />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
