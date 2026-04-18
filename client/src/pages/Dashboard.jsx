// pages/Dashboard.jsx
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import Chart from "../components/Chart";
import { DollarSign, TrendingUp, Wallet } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="pt-20 px-4 md:px-8 space-y-6">
        {/* Heading */}
        <h1 className="text-2xl font-bold text-gray-800 animate-fade-in">
          Welcome Back 👋
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card
            title="Total Earnings"
            value="Rs. 25,000"
            icon={<DollarSign className="text-indigo-600" />}
            color="bg-indigo-100"
          />
          <Card
            title="Weekly Growth"
            value="+12%"
            icon={<TrendingUp className="text-green-600" />}
            color="bg-green-100"
          />
          <Card
            title="Wallet Balance"
            value="Rs. 8,500"
            icon={<Wallet className="text-yellow-600" />}
            color="bg-yellow-100"
          />
        </div>

        {/* Chart */}
        <div className="animate-slide-up">
          <Chart />
        </div>
      </div>
    </div>
  );
}
