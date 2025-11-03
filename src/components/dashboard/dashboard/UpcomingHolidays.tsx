import React from "react";
import { FaUmbrellaBeach } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";

interface SectionProps {
  className?: string;
}

const UpcomingHolidays: React.FC<SectionProps> = ({ className }) => {
  const holidays = [
    { date: "01 Oct 2025", day: "Wednesday", title: "Independence Day" },
    { date: "25 Dec 2025", day: "Thursday", title: "Christmas Day" },
  ];

  return (
    <div className={`bg-white p-4 rounded-lg shadow ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <FaUmbrellaBeach className="text-[#1A9AD6]" />
          <h3 className="font-semibold">Upcoming Holidays</h3>
        </div>
        <FiChevronRight className="text-gray-400" />
      </div>
      <ul className="mt-2 space-y-2 text-sm">
        {holidays.map((holiday, idx) => (
          <li key={idx} className="flex justify-between">
            <p className="font-medium">{holiday.title}</p>
            <span className="text-gray-500">{holiday.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UpcomingHolidays;
