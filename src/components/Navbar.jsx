import { useState } from "react";
import { BiCalendar, BiUserPlus } from "react-icons/bi";
import { FaHotel } from "react-icons/fa6";
import {
  FiLogIn,
  FiLogOut,
  FiUser,
  FiSettings,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const user = false;
  const isAdmin = true;

  return (
    <header className="bg-emerald-800">
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center gap-2 py-4 group">
          <FaHotel
            className="text-gray-200 transition group-hover:text-emerald-400"
            size={22}
          />

          <Link
            to="/"
            className="text-2xl font-bold text-gray-200 transition group-hover:text-emerald-400"
          >
            Miro Hotel
          </Link>
        </div>

        {/* Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-200 md:hidden transition-all duration-200"
        >
          {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>

        {/* Navigation */}
        <nav
          className={`
    absolute left-0 top-[68px] w-full
    flex flex-col gap-4
    bg-emerald-800 p-4 text-gray-200
    transition-all duration-300 ease-in-out

    ${
      isOpen
        ? "translate-y-0 opacity-100 visible"
        : "-translate-y-3 opacity-0 invisible"
    }

    md:static md:visible md:flex md:w-auto
    md:translate-y-0 md:flex-row md:items-center
    md:gap-6 md:bg-transparent md:p-0 md:opacity-100
  `}
        >
          {/* Reservation */}
          <Link
            to="/hotels"
            className="flex items-center gap-1 rounded  text-sm font-bold transition hover:text-emerald-500"
          >
            Hotels
          </Link>

          <Link
            to="/reservation"
            className="flex items-center gap-1 rounded bg-emerald-600 px-2 py-1 text-sm font-bold transition hover:bg-emerald-500"
          >
            Reservation hotel
            <BiCalendar size={18} />
          </Link>

          {user ? (
            <>
              {/* Profile */}
              <Link
                to="/profile"
                className="flex items-center gap-1 text-sm font-bold transition hover:text-emerald-400"
              >
                <FiUser size={18} />
                Profile
              </Link>

              {/* Admin */}
              {isAdmin && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1 text-sm font-bold transition hover:text-emerald-400"
                >
                  <FiSettings size={18} />
                  Admin
                </Link>
              )}

              {/* Logout */}
              <button className="flex items-center gap-1 text-sm font-bold transition hover:text-emerald-400">
                Logout
                <FiLogOut size={18} />
              </button>
            </>
          ) : (
            <>
              {/* Login */}
              <Link
                to="/login"
                className="flex items-center gap-1 text-sm font-bold transition hover:text-emerald-400"
              >
                Login
                <FiLogIn size={18} />
              </Link>

              {/* Signup */}
              <Link
                to="/signup"
                className="flex items-center gap-1 text-sm font-bold transition hover:text-emerald-400"
              >
                Signup
                <BiUserPlus size={18} />
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
