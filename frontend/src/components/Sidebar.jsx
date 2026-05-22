import { Link, useLocation } from "react-router-dom";

import {
  FaUsers,
  FaDumbbell,
  FaMoneyBill,
  FaClipboardCheck,
  FaChartBar,
  FaCog,
  FaHome,
  FaTimes,
} from "react-icons/fa";

function Sidebar({ sidebarOpen, toggleSidebar }) {

  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Members",
      path: "/members",
      icon: <FaUsers />,
    },
    {
      name: "Trainers",
      path: "/trainers",
      icon: <FaDumbbell />,
    },
    {
      name: "Payments",
      path: "/payments",
      icon: <FaMoneyBill />,
    },
    {
      name: "Attendance",
      path: "/attendance",
      icon: <FaClipboardCheck />,
    },
    {
      name: "Analytics",
      path: "/analytics",
      icon: <FaChartBar />,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <FaCog />,
    },
  ];

  return (
    <>
      {/* Overlay */}
      {sidebarOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-[#111827] text-white p-5 z-50 transform transition-transform duration-300
        
        ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }
        
        lg:translate-x-0`}
      >

        {/* Header */}
        <div className="flex justify-between items-center mb-10">

          <h1 className="text-3xl font-bold">
            Gym Admin
          </h1>

          <button
            onClick={toggleSidebar}
            className="lg:hidden text-2xl"
          >
            <FaTimes />
          </button>

        </div>

        {/* Menu */}
        <div className="flex flex-col gap-3">

          {menuItems.map((item) => (

            <Link
              key={item.name}
              to={item.path}
              onClick={toggleSidebar}
              className={`flex items-center gap-3 p-3 rounded-lg transition
              
              ${
                location.pathname === item.path
                  ? "bg-[#22c55e] text-black"
                  : "hover:bg-[#1f2937]"
              }`}
            >
              {item.icon}
              {item.name}
            </Link>

          ))}

        </div>

      </div>
    </>
  );
}

export default Sidebar;