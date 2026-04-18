// pages/Reports.jsx
import Navbar from "../components/Navbar";

export default function Reports() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="pt-20 px-4 md:px-8 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 animate-fade-in">
          Reports & Insights
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-gray-600">Average Daily Income</h2>
            <p className="text-xl font-bold text-indigo-600">Rs. 1800</p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-gray-600">Highest Platform</h2>
            <p className="text-xl font-bold text-green-600">Fiverr</p>
          </div>
        </div>

        {/* Insight Box */}
        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-xl animate-slide-up">
          <p className="text-gray-700">
            ⚠️ Earnings dropped by 15% this week. Consider checking platform
            rates.
          </p>
        </div>
      </div>
    </div>
  );
}
