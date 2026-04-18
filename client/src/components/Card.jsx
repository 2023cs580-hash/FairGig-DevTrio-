// components/Card.jsx
export default function Card({ title, value, icon, color }) {
  return (
    <div
      className="bg-white rounded-2xl shadow-md p-4 flex items-center gap-4 
                    hover:shadow-xl transition duration-300 hover:-translate-y-1"
    >
      {/* Icon */}
      <div className={`p-3 rounded-xl ${color || "bg-indigo-100"}`}>{icon}</div>

      {/* Content */}
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h2 className="text-xl font-bold text-gray-800">{value}</h2>
      </div>
    </div>
  );
}
