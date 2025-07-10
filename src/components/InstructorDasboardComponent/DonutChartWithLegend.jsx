import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const pieData = [
  { name: "UI/UX Designer", value: 400 },
  { name: "UI/UX Designer", value: 300 },
  { name: "UI/UX Designer", value: 300 },
  { name: "UI/UX Designer", value: 200 },
  { name: "UI/UX Designer", value: 278 },
  { name: "UI/UX Designer", value: 189 },
  { name: "UI/UX Designer", value: 239 },
];

const COLORS = [
  "#C7691A",
  "#235ED1",
  "#F2C641",
  "#F36B2A",
  "#414420",
  "#27AE60",
  "#1C2A59",
];

const DonutChartWithLegend = () => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border flex flex-col md:flex-row items-center gap-5 md:gap-10 lg:gap-30 mt-6">
      <div className="relative w-full max-w-[400px] h-[400px]">
        <h2 className="text-2xl font-semibold text-[#1C2A59]">
          Top 7 Earning Courses
        </h2>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              innerRadius={120}
              outerRadius={150}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {pieData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-2">
        <h3 className="text-lg lg:text-2xl font-semibold text-[#1C2A59] mb-2">
          Course Name
        </h3>
        <ul className="flex flex-col gap-2">
          {pieData.map((entry, index) => (
            <li
              key={`legend-${index}`}
              className="flex items-center gap-3 text-[#1C2A59]"
            >
              <span
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              ></span>
              <p className="text-theme-primary">UI/UX Designer</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DonutChartWithLegend;
