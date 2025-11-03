import React from "react";

export default function AttendanceStats() {
  const stats = [
    { label: "Days present", value: "2", color: "bg-green-500" },
    { label: "Days absent", value: "2", color: "bg-red-500" },
    { label: "Overtime hours", value: "2", color: "bg-blue-500" },
    { label: "Late arrivals", value: "2", color: "bg-yellow-500" },
  ];

  return (
    <div className="">
      <div className="grid lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm p-4 ">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-3 h-3 rounded ${stat.color}`}></div>
              <span className="text-xs text-gray-600">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
