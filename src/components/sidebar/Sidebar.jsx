import { useSidebar } from "../context/SidebarContext";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUser,
  FaCalendarCheck,
  FaCalendarAlt,
  FaMoneyBill,
  FaUniversity,
  FaChalkboardTeacher,
  FaCog,
  FaHeadset,
  FaSignOutAlt,
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
} from "react-icons/fa";

const Sidebar = () => {
  const { isCollapsed, toggleCollapse, closeSidebar } = useSidebar();

  const mainItems = [
    { name: "Dashboard", icon: <FaHome />, link: "/dashboard" },
    { name: "Profile", icon: <FaUser />, link: "/Profile" },
    { name: "Attendance", icon: <FaCalendarCheck />, link: "/Attendance" },
    { name: "Leave", icon: <FaCalendarAlt />, link: "/Leave" },
    { name: "Payroll", icon: <FaMoneyBill />, link: "/Payroll" },
    { name: "Loan", icon: <FaUniversity />, link: "/Loan" },
    { name: "Training", icon: <FaChalkboardTeacher />, link: "/Training" },
  ];

  const secondaryItems = [
    { name: "Settings", icon: <FaCog />, link: "/settings" },
    { name: "Support", icon: <FaHeadset />, link: "/support" },
  ];

  const logoutItem = {
    name: "Log out",
    icon: <FaSignOutAlt />,
    link: "/logout",
  };

  return (
    <div
      className={`bg-white shadow-lg transition-all duration-300 flex flex-col
      ${isCollapsed ? "w-20" : "w-64"}`}
    >
      {/* Logo + Collapse Button */}
      <div className="flex items-center justify-between py-6 border-b px-4">
        <img
          src="/ats-logo.png"
          alt="ATS Logo"
          className={`transition-all ${isCollapsed ? "h-10 mx-auto" : "h-16"}`}
        />
        <button
          onClick={toggleCollapse}
          className="hidden md:flex items-center justify-center p-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
        >
          {isCollapsed ? <FaAngleDoubleRight /> : <FaAngleDoubleLeft />}
        </button>
      </div>

      {/* Menu */}
      <nav className="flex flex-col flex-1 px-2 mt-6">
        {/* Main items */}
        <div className="flex flex-col space-y-2">
          {mainItems.map((item, idx) => (
            <NavLink
              key={idx}
              to={item.link}
              className={({ isActive }) =>
                `flex items-center space-x-3 p-2 rounded-md transition-all 
                ${
                  isActive
                    ? "bg-[#1A9AD6] text-white font-semibold shadow"
                    : "text-gray-700 hover:bg-[#1A9AD6] hover:text-white"
                }`
              }
              onClick={closeSidebar}
            >
              <span className="text-lg">{item.icon}</span>
              {!isCollapsed && <span>{item.name}</span>}
            </NavLink>
          ))}
        </div>

        {/* Secondary items */}
        <div className="flex flex-col space-y-2 mt-8">
          {secondaryItems.map((item, idx) => (
            <NavLink
              key={idx}
              to={item.link}
              className={({ isActive }) =>
                `flex items-center space-x-3 p-2 rounded-md transition-all 
                ${
                  isActive
                    ? "bg-[#1A9AD6] text-white font-semibold shadow"
                    : "text-gray-700 hover:bg-[#1A9AD6] hover:text-white"
                }`
              }
              onClick={closeSidebar}
            >
              <span className="text-lg">{item.icon}</span>
              {!isCollapsed && <span>{item.name}</span>}
            </NavLink>
          ))}
        </div>

        {/* Log out at bottom */}
        <div className="mt-auto mb-6">
          <NavLink
            to={logoutItem.link}
            className={({ isActive }) =>
              `flex items-center space-x-3 p-2 rounded-md transition-all 
              ${
                isActive
                  ? "bg-[#1A9AD6] text-white font-semibold shadow"
                  : "text-gray-700 hover:bg-[#1A9AD6] hover:text-white"
              }`
            }
            onClick={closeSidebar}
          >
            <span className="text-lg">{logoutItem.icon}</span>
            {!isCollapsed && <span>{logoutItem.name}</span>}
          </NavLink>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
