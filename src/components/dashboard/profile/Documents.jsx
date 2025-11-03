import React from "react";
import { HiPlus } from "react-icons/hi";
import { AiOutlineFilePdf } from "react-icons/ai";

export default function DocumentsUpload() {
  const documents = [
    { name: "Employment contract", status: "Uploaded" },
    { name: "National ID", status: "Uploaded" },
    { name: "NYSC certificate", status: "Uploaded" },
    { name: "Degree certificate", status: "Uploaded" },
  ];

  return (
    <div className="">
      <div className="bg-white rounded-lg shadow-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Documents upload
          </h2>
          <HiPlus className="text-gray-600 cursor-pointer" size={24} />
        </div>

        {/* Documents List */}
        <div className="p-4">
          {documents.map((doc, index) => (
            <div
              key={index}
              className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-b-0"
            >
              <AiOutlineFilePdf
                className="text-red-500 flex-shrink-0"
                size={24}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{doc.name}</p>
                <p className="text-xs text-gray-500">{doc.status}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="p-4 pt-2">
          <button className="text-blue-500 text-sm font-medium hover:underline">
            View all documents
          </button>
        </div>
      </div>
    </div>
  );
}
