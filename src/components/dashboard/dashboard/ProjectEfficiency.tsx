import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface SectionProps {
  className?: string;
}

const data = [
  { month: "Jan", my: 65, team: 80 },
  { month: "Feb", my: 70, team: 75 },
  { month: "Mar", my: 60, team: 88 },
  { month: "Apr", my: 85, team: 68 },
  { month: "May", my: 53, team: 98 },
  { month: "Jun", my: 90, team: 88 },
  { month: "Jul", my: 75, team: 85 },
  { month: "Aug", my: 90, team: 75 },
  { month: "Sep", my: 70, team: 80 },
  { month: "Oct", my: 88, team: 60 },
  { month: "Nov", my: 45, team: 68 },
  { month: "Dec", my: 75, team: 75 },
];

const CustomLegend = () => (
  <div className="flex justify-center gap-6 mt-4">
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-full bg-blue-600"></div>
      <span className="text-sm text-gray-700">My efficiency</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-full bg-purple-500"></div>
      <span className="text-sm text-gray-700">Team efficiency</span>
    </div>
  </div>
);

const ProjectEfficiency: React.FC<SectionProps> = ({ className }) => {
  return (
    <div className={`bg-gray-50 p-6 rounded-lg ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <svg
            className="w-5 h-5 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-800">
            Project Efficiency
          </h3>
        </div>
        <div className="px-3 py-1 bg-teal-600 text-white text-sm font-medium rounded">
          2025 ▾
        </div>
      </div>

      <div className="mb-3">
        <h4 className="text-sm font-medium text-gray-600">Tech team</h4>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart
          data={data}
          margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="0"
            stroke="#f0f0f0"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9ca3af", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            ticks={[0, 20, 40, 60, 80, 100]}
            domain={[0, 100]}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "6px",
              fontSize: "12px",
            }}
          />
          <Line
            type="linear"
            dataKey="my"
            stroke="#2563eb"
            strokeWidth={2.5}
            dot={false}
          />
          <Line
            type="linear"
            dataKey="team"
            stroke="#a855f7"
            strokeWidth={2.5}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>

      <CustomLegend />
    </div>
  );
};

export default ProjectEfficiency;
