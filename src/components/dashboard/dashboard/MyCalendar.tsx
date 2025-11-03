import React from "react";
import { FaCalendarCheck } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";

interface SectionProps {
  className?: string;
}

const MyCalendar: React.FC<SectionProps> = ({ className }) => {
  const tasks = [
    { title: "2 Things to review", date: "Today" },
    { title: "1 Team Sync", date: "Tomorrow" },
  ];

  return (
    <div className={`bg-white p-4 rounded-lg shadow ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <FaCalendarCheck className="text-[#1A9AD6]" />
          <h3 className="font-semibold">My Calendar</h3>
        </div>
        <FiChevronRight className="text-gray-400" />
      </div>
      <ul className="mt-2 space-y-2 text-sm">
        {tasks.map((task, idx) => (
          <li key={idx} className="flex justify-between">
            <span>{task.title}</span>
            <span className="text-gray-500">{task.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyCalendar;
