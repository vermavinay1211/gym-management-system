import { FaBars } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function Navbar({ toggleSidebar = () => {} }) {

  const navigate = useNavigate();

  // Logout
  const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <div className="bg-white shadow-md p-4 rounded-xl flex justify-between items-center">

      {/* Left */}
      <div className="flex items-center gap-4">

        <button
          onClick={toggleSidebar}
          className="lg:hidden text-2xl"
        >
          <FaBars />
        </button>

        <h1 className="text-2xl font-bold">
          Dashboard
        </h1>

      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        <p className="font-medium hidden sm:block">
          Admin
        </p>

        <div className="w-10 h-10 rounded-full bg-[#22c55e] flex items-center justify-center font-bold text-white">
          A
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Navbar;