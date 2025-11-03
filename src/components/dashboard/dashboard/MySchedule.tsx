import React from "react";
import { FaCalendarDay } from "react-icons/fa";

interface SectionProps {
  className?: string;
}

const MySchedule: React.FC<SectionProps> = ({ className }) => {
  const meetings = [
    { title: "Meeting with CCO - Project Update", time: "Today 10:00am" },
    { title: "Meeting with HOD - Team Performance", time: "Today 2:00pm" },
    { title: "Meeting with CEO - Strategy Review", time: "Tomorrow 11:00am" },
  ];

  return (
    <div className={`bg-white p-4 rounded-lg shadow ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <FaCalendarDay className="text-[#1A9AD6]" />
          <h3 className="font-semibold">My Schedule</h3>
        </div>
        <button className="text-[#1A9AD6] text-sm hover:underline">View all</button>
      </div>
      <ul className="space-y-2">
        {meetings.map((m, idx) => (
          <li key={idx} className="p-2 border rounded-lg hover:bg-gray-50 transition">
            <p className="font-medium">{m.title}</p>
            <span className="text-xs text-gray-500">{m.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MySchedule;
