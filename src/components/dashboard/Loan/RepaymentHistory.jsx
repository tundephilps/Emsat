import React from "react";
import { Link } from "react-router-dom";

const repaymentData = [
  {
    date: "August 28, 2025",
    amount: "₦50,000",
    status: "Upcoming",
    balance: "-",
  },
  {
    date: "July 28, 2025",
    amount: "₦50,000",
    status: "Paid",
    balance: "₦200,000",
  },
  {
    date: "July 28, 2025",
    amount: "₦50,000",
    status: "Paid",
    balance: "₦150,000",
  },
  {
    date: "July 28, 2025",
    amount: "₦50,000",
    status: "Paid",
    balance: "₦100,000",
  },
  {
    date: "June 28, 2025",
    amount: "₦50,000",
    status: "Paid",
    balance: "₦50,000",
  },
];

const getStatusStyle = (status) => {
  switch (status) {
    case "Paid":
      return "bg-green-100 text-green-600 px-2 py-1 rounded-full text-sm font-medium";
    case "Upcoming":
      return "bg-yellow-100 text-yellow-600 px-2 py-1 rounded-full text-sm font-medium";
    default:
      return "bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm font-medium";
  }
};

export default function RepaymentHistory() {
  return (
    <div className="p-2  ">
      {/* Header */}
      <div className="text-center mb-6">
        <Link to="/LoanPolicy">
          <h2 className="text-lg font-semibold border border-gray-400 w-full rounded-md py-2 px-6 inline-block bg-gray-50">
            Loan policy
          </h2>
        </Link>
      </div>

      {/* Loan Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 border rounded-lg text-center">
          <p className="text-sm text-gray-500">Loan amount</p>
          <p className="text-xl font-bold">₦500,000</p>
        </div>
        <div className="p-4 border rounded-lg text-center">
          <p className="text-sm text-gray-500">Outstanding balance</p>
          <p className="text-xl font-bold">₦200,000</p>
        </div>
      </div>

      {/* Repayment History Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-md font-semibold">Repayment history</h3>
        <a href="#" className="text-blue-500 text-sm hover:underline">
          View more details
        </a>
      </div>

      {/* Repayment History Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b text-gray-600 text-sm">
              <th className="py-2 px-3">Date</th>
              <th className="py-2 px-3">Amount</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Balance remaining</th>
            </tr>
          </thead>
          <tbody>
            {repaymentData.map((item, index) => (
              <tr
                key={index}
                className="border-b border-gray-200  hover:bg-gray-50"
              >
                <td className="py-2 px-3">{item.date}</td>
                <td className="py-2 px-3">{item.amount}</td>
                <td className="py-2 px-3">
                  <span className={getStatusStyle(item.status)}>
                    {item.status}
                  </span>
                </td>
                <td className="py-2 px-3">{item.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
