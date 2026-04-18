// pages/Community.jsx
import Navbar from "../components/Navbar";

export default function Community() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="pt-20 px-4 md:px-8 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 animate-fade-in">
          Community Discussions
        </h1>

        {/* Post Box */}
        <div className="bg-white p-4 rounded-2xl shadow-md space-y-3 animate-slide-up">
          <p className="font-semibold text-gray-800">Ali (Careem Driver)</p>
          <p className="text-gray-600">
            Anyone else facing reduced fares this week?
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-md space-y-3 animate-slide-up">
          <p className="font-semibold text-gray-800">Sara (Freelancer)</p>
          <p className="text-gray-600">Fiverr commissions increased again 😡</p>
        </div>

        {/* Add Post */}
        <div className="bg-white p-4 rounded-2xl shadow-md">
          <textarea
            placeholder="Share your experience..."
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
          />
          <button className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition">
            Post
          </button>
        </div>
      </div>
    </div>
  );
}
