import { NavLink } from "react-router-dom";
import { AiOutlineDashboard } from "react-icons/ai";
import { FaHotel } from "react-icons/fa";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-6 py-3 ${
      isActive ? "bg-gray-200 text-black" : "text-white"
    }`;

  return (
    <div className="bg-neutral-800 w-75 h-screen fixed top-0 left-0 hidden md:block">
      <div>
        <img
          className="max-w-[200px] m-4"
          src="/logo-hotel.png"
          alt="Logo"
        />
        <h2 className="px-6 py-4 text-lg font-semibold text-white">Principal</h2>

        <NavLink to="/dashboard" className={linkClass}>
          <AiOutlineDashboard className="text-xl" /> Dashboard
        </NavLink>

        <NavLink to="/" className={linkClass}>
          <FaHotel className="text-xl" /> Liste des hôtels
        </NavLink>
      </div>
    </div>
  );
}
