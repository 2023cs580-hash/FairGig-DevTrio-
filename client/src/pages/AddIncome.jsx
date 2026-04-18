// pages/AddIncome.jsx
import Navbar from "../components/Navbar";
import { useState } from "react";

export default function AddIncome() {
  const [form, setForm] = useState({
    platform: "",
    amount: "",
  });

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="pt-20 px-4 flex justify-center">
        <form className="bg-white w-full max-w-md p-6 rounded-2xl shadow-lg space-y-4 animate-fade-in">
          <h2 className="text-xl font-bold text-gray-800 text-center">
            Add Income
          </h2>

          <input
            type="text"
            placeholder="Platform (Uber, Fiverr)"
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            onChange={(e) => setForm({ ...form, platform: e.target.value })}
          />

          <input
            type="number"
            placeholder="Amount"
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <button
            className="w-full bg-indigo-600 text-white py-3 rounded-xl 
                       hover:bg-indigo-700 transition transform hover:scale-105"
          >
            Save Income
          </button>
        </form>
      </div>
    </div>
  );
}
