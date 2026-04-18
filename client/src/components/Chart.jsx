// components/Chart.jsx
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", earnings: 1200 },
  { name: "Tue", earnings: 2100 },
  { name: "Wed", earnings: 800 },
  { name: "Thu", earnings: 1600 },
  { name: "Fri", earnings: 2400 },
  { name: "Sat", earnings: 1800 },
  { name: "Sun", earnings: 2200 },
];

export default function Chart() {
  return (
    <div
      className="bg-white p-4 rounded-2xl shadow-md 
                    hover:shadow-xl transition duration-300"
    >
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Weekly Earnings
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="earnings"
            stroke="#4f46e5"
            strokeWidth={3}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
