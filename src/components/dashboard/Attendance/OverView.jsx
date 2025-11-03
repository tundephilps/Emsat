import React from "react";

export default function AttendanceOverview() {
  const attendanceData = [
    {
      percentage: "81%",
      value: 81,
      color: "bg-green-500",
      lightColor: "bg-green-100",
    },
    {
      percentage: "12%",
      value: 12,
      color: "bg-yellow-500",
      lightColor: "bg-yellow-100",
    },
    {
      percentage: "07%",
      value: 7,
      color: "bg-red-500",
      lightColor: "bg-red-100",
    },
  ];

  const legend = [
    { label: "Present", color: "bg-green-500" },
    { label: "Late", color: "bg-yellow-500" },
    { label: "Absent", color: "bg-red-500" },
  ];

  return (
    <div className="">
      <div className="bg-white rounded-lg shadow-md w-full  p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-800">
            Attendance overview
          </h2>
          <button className="px-4 py-1 bg-teal-600 text-white text-sm rounded-full hover:bg-teal-700">
            August '24
          </button>
        </div>

        {/* Progress Bars */}
        <div className="space-y-4 mb-6">
          {attendanceData.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700 w-8">
                {item.percentage}
              </span>
              <div
                className={`flex-1 h-6 rounded-full ${item.lightColor} overflow-hidden`}
              >
                <div
                  className={`h-full rounded-full ${item.color}`}
                  style={{ width: `${item.value}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex gap-6 justify-end">
          {legend.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded ${item.color}`}></div>
              <span className="text-sm text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
