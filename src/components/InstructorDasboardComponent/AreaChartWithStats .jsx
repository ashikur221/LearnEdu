import { AreaChart, Area, Tooltip, ResponsiveContainer, XAxis } from "recharts";

const data = [
  { month: "Jan", value: 400 },
  { month: "Feb", value: 1500 },
  { month: "Mar", value: 300 },
  { month: "Apr", value: 154 },
  { month: "May", value: 1200 },
  { month: "Jun", value: 2950 },
  { month: "Jul", value: 1120 },
  { month: "Aug", value: 610 },
  { month: "Sep", value: 910 },
  { month: "Oct", value: 1480 },
  { month: "Nov", value: 760 },
  { month: "Dec", value: 690 },
];

const AreaChartWithStats = () => {
  return (
    <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border">
      {/* Top Stats */}
      <div className="flex justify-between mb-6 flex-wrap gap-4">
        <div>
          <p className="text-xs text-white bg-[#1C2A59] px-2 py-1 rounded-full w-fit mb-1">
            Current Month
          </p>
          <h3 className="text-xl font-semibold">$23165</h3>
          <p className="text-xs text-[#F9A826] font-medium mt-1">
            0.14 ↑ VS last month
          </p>
        </div>
        <div>
          <p className="text-xs text-white bg-[#D2A123] px-2 py-1 rounded-full w-fit mb-1">
            Last Month
          </p>
          <h3 className="text-xl font-semibold">$23165</h3>
          <p className="text-xs text-red-500 font-medium mt-1">
            0.14 ↓ VS that last month
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <XAxis dataKey="month" hide />
            <Tooltip
              contentStyle={{
                borderRadius: "6px",
                padding: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                border: "none",
              }}
              labelStyle={{ fontSize: "12px" }}
              formatter={(value) => [`$${value}`, ""]}
            />
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1F2A61" stopOpacity="0.3" />
                <stop
                  offset="100%"
                  stopColor="rgba(64, 86, 199, 0.04)"
                  stopOpacity="0.1"
                />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="value"
              stroke="rgba(31, 42, 97, 0.4)"
              strokeWidth={0.8}
              fill="url(#colorValue)"
              dot={{ r: 2, stroke: "#1F2A61", fill: "white", strokeWidth: 1 }}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AreaChartWithStats;
