import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Link } from "react-router-dom";

const TeamLeave = () => {
  const [date, setDate] = useState(new Date());

  // Example leave days (mark them in the calendar)
  const leaveDays = [
    new Date(2025, 7, 16), // Aug 16, 2025
    new Date(2025, 7, 28), // Aug 28, 2025
    new Date(2025, 7, 29), // Aug 29, 2025
    new Date(2025, 7, 30), // Aug 30, 2025
  ];

  const isLeaveDay = (date) => {
    return leaveDays.some((d) => d.toDateString() === date.toDateString());
  };

  return (
    <div className="bg-white rounded-lg shadow p-4">
      {/* Header */}
      <Link to="/leave-policy">
        <div className="text-center font-semibold text-gray-700 border-b pb-2 mb-4">
          Request Leave
        </div>
      </Link>

      {/* Entitlement and Used Days */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-yellow-100 rounded-lg p-4 text-center">
          <p className="text-3xl font-bold text-yellow-600">30</p>
          <p className="text-gray-600 text-sm">Total days Left</p>
        </div>
        <div className="bg-yellow-100 rounded-lg p-4 text-center">
          <p className="text-3xl font-bold text-yellow-600">10</p>
          <p className="text-gray-600 text-sm">Two Pending Approvals</p>
        </div>
      </div>

      {/* Calendar */}
      <div className="w-full">
        <p className="font-medium text-gray-700 mb-2">My leave calendar</p>
        <Calendar
          onChange={setDate}
          value={date}
          tileClassName={({ date }) =>
            isLeaveDay(date) ? "bg-green-500 text-white rounded-full" : null
          }
          className="w-full"
        />
      </div>
    </div>
  );
};

export default TeamLeave;
