import React from "react";
import { FaClock } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";

interface SectionProps {
  className?: string;
}

const ClockIn: React.FC<SectionProps> = ({ className }) => {
  return (
    <div className={`bg-white p-4 rounded-lg shadow ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <FaClock className="text-[#1A9AD6]" />
          <h3 className="font-semibold">Clock in</h3>
        </div>
        <FiChevronRight className="text-gray-400" />
      </div>
      <p className="text-sm text-gray-500">05 Aug 2025 - Friday</p>
      <p className="text-xl mt-2">00:00:00</p>
    </div>
  );
};

export default ClockIn;
