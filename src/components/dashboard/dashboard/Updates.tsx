import React from "react";
import { FaBell } from "react-icons/fa";

interface SectionProps {
  className?: string;
}

const Updates: React.FC<SectionProps> = ({ className }) => {
  const updates = [
    { title: "New remote work policy", time: "Aug 23, 2025" },
    { title: "Company Anniversary", time: "2 minutes ago" },
    { title: "Creation of microteams", time: "2 minutes ago" },
    { title: "New year Holiday", time: "2 minutes ago" },
  ];

  return (
    <div className={`bg-white p-4 rounded-lg shadow ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <FaBell className="text-[#1A9AD6]" />
          <h3 className="font-semibold">Updates</h3>
        </div>
        <button className="text-[#1A9AD6] text-sm hover:underline">View all</button>
      </div>
      <ul className="space-y-2">
        {updates.map((u, idx) => (
          <li key={idx} className="p-2 border rounded-lg hover:bg-gray-50 transition">
            <p className="font-medium">{u.title}</p>
            <span className="text-xs text-gray-500">{u.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Updates;
