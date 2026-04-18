// components/Navbar.jsx
import { useState } from "react";
import { Menu, X, User } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="flex items-center justify-between px-4 py-3 md:px-8">
        {/* Logo */}
        <h1 className="text-xl font-bold text-indigo-600 tracking-wide">
          FairGig
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-gray-700 font-medium items-center">
          <a href="/" className="hover:text-indigo-600 transition">
            Dashboard
          </a>
          <a href="/add-income" className="hover:text-indigo-600 transition">
            Add Income
          </a>
          <a href="/reports" className="hover:text-indigo-600 transition">
            Reports
          </a>
          <a href="/community" className="hover:text-indigo-600 transition">
            Community
          </a>

          {/* Auth Buttons */}
          <a
            href="/login"
            className="ml-4 px-4 py-1.5 rounded-lg border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white transition"
          >
            Login
          </a>

          <a
            href="/register"
            className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            Register
          </a>
        </div>

        {/* Mobile Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white px-4 transition-all duration-300 overflow-hidden ${open ? "max-h-80 py-4" : "max-h-0"}`}
      >
        <div className="flex flex-col gap-3 text-gray-700">
          <a href="/">Dashboard</a>
          <a href="/add-income">Add Income</a>
          <a href="/reports">Reports</a>
          <a href="/community">Community</a>

          <hr />

          <a href="/login" className="text-indigo-600">
            Login
          </a>
          <a
            href="/register"
            className="text-white bg-indigo-600 px-3 py-1 rounded-lg"
          >
            Register
          </a>
        </div>
      </div>
    </nav>
  );
}
