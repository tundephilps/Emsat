import React, { useState } from "react";
import { MdFilterList, MdChevronRight } from "react-icons/md";

export default function AttendanceMaster() {
  const [selectedRow, setSelectedRow] = useState(null);

  const attendanceData = [
    {
      id: 1,
      employeeNumber: "EMP001",
      attendance: "2024-07-16",
      checkIn: "08:30 AM",
      clockOut: "05:00 PM",
      method: "Facial recognition",
      splitID: "0",
      totalHours: "8h 30m",
      late: "No",
      absent: "No",
      createdAt: "2024-07-16",
      updatedAt: "2024-07-16",
    },
    {
      id: 2,
      employeeNumber: "EMP002",
      attendance: "2024-07-16",
      checkIn: "09:00 AM",
      clockOut: "05:30 PM",
      method: "Facial recognition",
      splitID: "0",
      totalHours: "8h 30m",
      late: "Yes",
      absent: "No",
      createdAt: "2024-07-16",
      updatedAt: "2024-07-16",
    },
    {
      id: 3,
      employeeNumber: "EMP003",
      attendance: "2024-07-16",
      checkIn: "08:45 AM",
      clockOut: "05:15 PM",
      method: "Facial recognition",
      splitID: "0",
      totalHours: "8h 30m",
      late: "No",
      absent: "No",
      createdAt: "2024-07-16",
      updatedAt: "2024-07-16",
    },
    {
      id: 4,
      employeeNumber: "EMP004",
      attendance: "2024-07-16",
      checkIn: "08:30 AM",
      clockOut: "05:00 PM",
      method: "Facial recognition",
      splitID: "0",
      totalHours: "8h 30m",
      late: "No",
      absent: "No",
      createdAt: "2024-07-16",
      updatedAt: "2024-07-16",
    },
    {
      id: 5,
      employeeNumber: "EMP005",
      attendance: "2024-07-16",
      checkIn: "08:20 AM",
      clockOut: "05:00 PM",
      method: "Facial recognition",
      splitID: "0",
      totalHours: "8h 40m",
      late: "No",
      absent: "No",
      createdAt: "2024-07-16",
      updatedAt: "2024-07-16",
    },
  ];

  const headers = [
    { key: "id", label: "ID", width: "w-16" },
    { key: "employeeNumber", label: "Employee Number", width: "w-40" },
    { key: "attendance", label: "Attendance", width: "w-32" },
    { key: "checkIn", label: "Check in", width: "w-32" },
    { key: "clockOut", label: "Clock out", width: "w-32" },
    { key: "method", label: "Method", width: "w-40" },
    { key: "splitID", label: "Split ID", width: "w-20" },
    { key: "totalHours", label: "Total Hours", width: "w-32" },
    { key: "late", label: "Late", width: "w-32" },
    { key: "absent", label: "Absent", width: "w-32" },
    { key: "createdAt", label: "Created at", width: "w-32" },
    { key: "updatedAt", label: "Updated at", width: "w-32" },
  ];

  return (
    <div className="flex items-center justify-center lg:w-[100%] overflow-x-auto">
      <div className="bg-white rounded-lg shadow-md w-full ">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Attendance master
          </h2>
          <button className="text-blue-500 text-sm font-medium hover:underline">
            View all
          </button>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                {headers.map((header) => (
                  <th
                    key={header.key}
                    className={`px-4 py-3 text-left text-xs font-medium text-gray-600 ${header.width}`}
                  >
                    <div className="flex items-center gap-1">
                      {header.label}
                      <MdFilterList className="text-gray-400" size={14} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((row, index) => (
                <tr
                  key={row.id}
                  className={`border-b hover:bg-gray-50 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="px-4 py-3 text-sm text-gray-700">{row.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {row.employeeNumber}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {row.attendance}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {row.checkIn}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {row.clockOut}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {row.method}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700 text-center">
                    {row.splitID}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {row.totalHours}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {row.late}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {row.absent}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {row.createdAt}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {row.updatedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden">
          {attendanceData.map((row, index) => (
            <div key={row.id} className="border-b last:border-b-0">
              <div
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50"
                onClick={() =>
                  setSelectedRow(selectedRow === row.id ? null : row.id)
                }
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-gray-500">
                      ID: {row.id}
                    </span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-sm font-semibold text-gray-800">
                      {row.employeeNumber}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">{row.attendance}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {row.checkIn} - {row.clockOut}
                  </div>
                </div>
                <MdChevronRight
                  className={`text-gray-400 transition-transform ${
                    selectedRow === row.id ? "rotate-90" : ""
                  }`}
                  size={20}
                />
              </div>

              {selectedRow === row.id && (
                <div className="px-4 pb-4 bg-gray-50 space-y-2">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-xs text-gray-600">Method:</span>
                    <span className="text-xs font-medium text-gray-800">
                      {row.method}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-xs text-gray-600">Total Hours:</span>
                    <span className="text-xs font-medium text-gray-800">
                      {row.totalHours}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-xs text-gray-600">Split ID:</span>
                    <span className="text-xs font-medium text-gray-800">
                      {row.splitID}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-xs text-gray-600">Late:</span>
                    <span
                      className={`text-xs font-medium ${
                        row.late === "Yes" ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      {row.late}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-xs text-gray-600">Absent:</span>
                    <span
                      className={`text-xs font-medium ${
                        row.absent === "Yes" ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      {row.absent}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-xs text-gray-600">Created:</span>
                    <span className="text-xs font-medium text-gray-800">
                      {row.createdAt}
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-xs text-gray-600">Updated:</span>
                    <span className="text-xs font-medium text-gray-800">
                      {row.updatedAt}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
