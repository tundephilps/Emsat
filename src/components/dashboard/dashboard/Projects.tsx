import React from "react";
import { FaProjectDiagram } from "react-icons/fa";

interface SectionProps {
  className?: string;
}

const Projects: React.FC<SectionProps> = ({ className }) => {
  const stats = {
    total: 5,
    completed: 12,
    inProgress: 3,
    pending: 4,
    unresolved: 1,
    backlogs: 2,
  };

  return (
    <div className={`bg-white p-4 rounded-lg shadow ${className}`}>
      <div className="flex items-center space-x-2 mb-2">
        <FaProjectDiagram className="text-[#1A9AD6]" />
        <h3 className="font-semibold">Projects</h3>
      </div>
      <ul className="text-xs text-gray-700 space-y-1">
        <li>Total Projects: {stats.total}</li>
        <li>Completed Tasks: {stats.completed}</li>
        <li>Projects in Progress: {stats.inProgress}</li>
        <li>Pending Tasks: {stats.pending}</li>
        <li>Unresolved Projects: {stats.unresolved}</li>
        <li>Backlogs: {stats.backlogs}</li>
      </ul>
    </div>
  );
};

export default Projects;
