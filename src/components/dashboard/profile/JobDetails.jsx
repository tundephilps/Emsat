import React from "react";
import { HiDotsVertical } from "react-icons/hi";
import { MdWork } from "react-icons/md";

export default function JobDetails() {
  const jobFields = [
    { label: "Staff ID:", value: "ATS/TECH/010" },
    { label: "Role:", value: "Graduate trainee" },
    { label: "Office email:", value: "johndoe@aesiraux.com" },
    { label: "Status:", value: "Active/leave" },
    { label: "Department:", value: "Tech" },
    { label: "Manager:", value: "Eng/ Owirna" },
    { label: "Date joined:", value: "December 2024" },
    { label: "Work type:", value: "Full-contract/part time" },
    { label: "Work location:", value: "Remote/onsite/hybrid" },
  ];

  return (
    <div className="">
      <div className="bg-white rounded-lg shadow-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <MdWork className="text-gray-600" size={20} />
            <h2 className="text-lg font-semibold text-gray-800">Job details</h2>
          </div>
          <HiDotsVertical className="text-gray-600 cursor-pointer" size={20} />
        </div>

        {/* Job Information Fields */}
        <div className="p-4">
          {jobFields.map((field, index) => (
            <div
              key={index}
              className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0"
            >
              <span className="text-sm text-gray-600">{field.label}</span>
              <span className="text-sm text-gray-800 font-medium text-right">
                {field.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
