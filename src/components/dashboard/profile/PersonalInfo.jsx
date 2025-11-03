import React from "react";
import { HiDotsVertical } from "react-icons/hi";
import { FiUser } from "react-icons/fi";

export default function PersonalInfo() {
  const infoFields = [
    { label: "First name:", value: "John" },
    { label: "Last name:", value: "Doe" },
    { label: "Date of birth:", value: "19/12/1986" },
    { label: "Gender:", value: "Female" },
    { label: "Marital status:", value: "Married" },
    { label: "Phone number:", value: "07014282001" },
    { label: "Address:", value: "Tudun-yola" },
    { label: "Next of kin:", value: "Mama" },
    { label: "Emergency contact:", value: "07014282001" },
    { label: "Emergency contact address:", value: "Tudun-yola" },
  ];

  return (
    <div className="">
      <div className="bg-white rounded-lg  w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <FiUser className="text-gray-600" size={20} />
            <h2 className="text-lg font-semibold text-gray-800">
              Personal information
            </h2>
          </div>
          <HiDotsVertical className="text-gray-600 cursor-pointer" size={20} />
        </div>

        {/* Information Fields */}
        <div className="p-4">
          {infoFields.map((field, index) => (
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
