import React from "react";
import { Link } from "react-router-dom";

import { FaEllipsisV } from "react-icons/fa";

const loanRequests = [
  {
    date: "Aug 16, 2025",
    type: "Laptop",
    amount: "₦200,000",
    status: "Pending",
  },
  {
    date: "May 15, 2025",
    type: "Personal",
    amount: "₦200,000",
    status: "Rejected",
  },
  {
    date: "Nov 16, 2023",
    type: "Personal",
    amount: "₦200,000",
    status: "Rejected",
  },
  {
    date: "Jan 11, 2023",
    type: "Personal",
    amount: "₦200,000",
    status: "Approved",
  },
  {
    date: "Jan 11, 2023",
    type: "Personal",
    amount: "₦200,000",
    status: "Approved",
  },
  {
    date: "Jan 11, 2023",
    type: "Personal",
    amount: "₦200,000",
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
export default function LoanRequest() {
  return (
    <div className="p-2  ">
      {/* Header */}
      <div className="text-center mb-6">
        <Link to="/LoanPolicy">
          <h2 className="text-lg font-semibold border border-gray-400 w-full rounded-md py-2 px-6 inline-block bg-gray-50">
            Apply for Loan
          </h2>
        </Link>
      </div>

      {/* Loan Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 border rounded-lg text-center">
          <p className="text-sm text-gray-500">Due Date</p>
          <p className="text-xl font-bold">28th August 2026</p>
        </div>
        <div className="p-4 border rounded-lg text-center">
          <p className="text-sm text-gray-500">Monthly Deduction</p>
          <p className="text-xl font-bold">₦50,000</p>
        </div>
      </div>

      {/* Repayment History Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-md font-semibold">Loan Requests</h3>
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
              <th className="py-2 px-3">Loan type</th>
              <th className="py-2 px-3">Amount</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loanRequests.map((item, index) => (
              <tr
                key={index}
                className="border-b border-gray-200 hover:bg-gray-50"
              >
                <td className="py-2 px-3">{item.date}</td>
                <td className="py-2 px-3">{item.type}</td>
                <td className="py-2 px-3">{item.amount}</td>
                <td className="py-2 px-3">
                  <span className={getStatusStyle(item.status)}>
                    {item.status}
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
