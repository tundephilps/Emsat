import React from "react";

interface SectionProps {
  className?: string;
}

const ProjectStatus: React.FC<SectionProps> = ({ className }) => {
  const completion = 86;

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="font-semibold mb-4">Project Status</h3>
      <div
        className={` flex flex-col items-center justify-center ${className}`}
      >
        <div className="relative w-24 h-24">
          <svg className="w-full h-full" viewBox="0 0 36 36">
            <path
              className="text-gray-200"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
              d="M18 2.0845
               a 15.9155 15.9155 0 0 1 0 31.831
               a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-[#1A9AD6]"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray={`${completion}, 100`}
              fill="none"
              d="M18 2.0845
               a 15.9155 15.9155 0 0 1 0 31.831
               a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-semibold">
            {completion}%
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-2">Time limit: 12 days left</p>
      </div>
    </div>
  );
};

export default ProjectStatus;
