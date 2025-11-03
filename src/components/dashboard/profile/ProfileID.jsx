import React from "react";
import { HiDotsVertical } from "react-icons/hi";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

export default function ProfileID() {
  return (
    <div className="">
      <div className="bg-white rounded-lg w-full p-2">
        {/* Header with Profile ID and Menu */}
        <div className="flex justify-between items-center mb-6">
          <span className="text-gray-600 font-medium">Profile ID</span>
          <HiDotsVertical className="text-gray-600 cursor-pointer" size={20} />
        </div>

        {/* Profile Image and Name */}
        <div className="flex items-start gap-6 mb-6">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
            alt="Profile"
            className=" h-48 rounded-lg object-contain"
          />
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-800 mb-1">John doe</h2>
            <p className="text-sm text-gray-500 mb-4">Influenza mayor</p>

            {/* Contact Information */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MdEmail size={16} />
                <span>johndoe@aesiraux.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MdPhone size={16} />
                <span>+234 7457797</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MdLocationOn size={16} />
                <span>Lagos, Nigeria</span>
              </div>
            </div>
            {/* Skills/Tags */}
            <div className="flex gap-1 flex-wrap pt-4">
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                Dev
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                Python
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                Dancing
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                Music
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
