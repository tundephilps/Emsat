import React from "react";
import { FaCalendarAlt } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";

interface SectionProps {
  className?: string;
}

const Leave: React.FC<SectionProps> = ({ className }) => {
  return (
    <div className={`bg-white p-4 rounded-lg shadow ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <FaCalendarAlt className="text-[#1A9AD6]" />
          <h3 className="font-semibold">Leave</h3>
        </div>
        <FiChevronRight className="text-gray-400" />
      </div>
      <p className="text-sm text-gray-500">Pending 1 leave approval</p>
      <p className="mt-2">Personal leave - Aug 28, 2025</p>
    </div>
  );
};

export default Leave;
