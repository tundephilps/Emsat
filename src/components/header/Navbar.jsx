import { useEffect, useState } from "react";
import { FaBell, FaBars, FaSearch, FaClock } from "react-icons/fa";
import { useSidebar } from "../context/SidebarContext";
import Face from "../../assets/face.jpg";

export default function Navbar() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const { toggleSidebar } = useSidebar();

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setDate(
        now.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      );
      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <header className="w-full sticky top-0 z-30 bg-white  px-6 py-3 flex items-center justify-between">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Sidebar Toggle on Mobile */}
        <button
          onClick={toggleSidebar}
          className="md:hidden text-xl text-gray-700 focus:outline-none hover:text-blue-600"
        >
          <FaBars />
        </button>

        <h1 className="text-xl font-semibold text-gray-800">
          Good to have you, John
        </h1>
      </div>

      {/* Center Search */}
      <div className="hidden md:flex items-center relative w-64">
        <FaSearch className="absolute left-3 text-gray-400 text-sm" />
        <input
          type="text"
          placeholder="Search"
          className="w-full pl-9 pr-3 py-1.5 text-sm border border-gray-400 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        {/* Clock with icon */}
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <div className="relative">
            <FaBell className="text-gray-600 text-lg" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[11px]">{date}</span>
            <span className="text-[11px]">{time}</span>
          </div>
        </div>

        {/* Notifications */}

        {/* Profile */}
        <div className="flex items-center gap-2">
          <img
            src={Face}
            alt="Profile"
            className="w-9 h-9 rounded-full object-cover"
          />
          <div className="hidden sm:flex flex-col text-xs">
            <span className="font-medium text-gray-800">John Doe</span>
            <span className="text-gray-500">Micro Team Leader</span>
          </div>
        </div>
      </div>
    </header>
  );
}
