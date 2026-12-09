import {
  IndianRupee,
  Package,
  Users,
  AlertTriangle
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import { StatCard } from "@bizdesk/ui";

const salesData = [
  { day: "Mon", sales: 4000 },
  { day: "Tue", sales: 6500 },
  { day: "Wed", sales: 5200 },
  { day: "Thu", sales: 8100 },
  { day: "Fri", sales: 6200 },
  { day: "Sat", sales: 9000 },
  { day: "Sun", sales: 9500 }
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Business Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Overview of your business performance
        </p>
        <p className="mt-2 text-xs text-amber-600">
          Demo data — Database not connected yet
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4
        sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Revenue"
          value="₹48,500"
          icon={<IndianRupee size={20} />}
          description="Sample weekly revenue"
        />

        <StatCard
          title="Total Products"
          value="128"
          icon={<Package size={20} />}
          description="Sample product count"
        />

        <StatCard
          title="Customers"
          value="86"
          icon={<Users size={20} />}
          description="Sample registered customers"
        />

        <StatCard
          title="Low Stock"
          value="7"
          icon={<AlertTriangle size={20} />}
          description="Sample low-stock products"
        />
      </div>

      <div className="rounded-xl border
        border-slate-200 bg-white p-5
        dark:border-slate-700 dark:bg-slate-800">

        <h2 className="mb-6 text-lg font-semibold">
          Sales Overview
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salesData}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip
              formatter={(value) => `₹${value}`}
            />
            <Bar
              dataKey="sales"
              fill="#6366f1"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
