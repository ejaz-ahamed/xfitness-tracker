import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#A000FF", "#FF9304"];
const RADIAN = Math.PI / 180;

const renderPercent = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (!percent) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={12}>
      {`${Math.round(percent * 100)}%`}
    </text>
  );
};

function OverallData({ records }) {
  const totals = records.reduce(
    (acc, r) => ({
      intake: acc.intake + (Number(r.calorieIntake) || 0),
      burned: acc.burned + (Number(r.calorieBurned) || 0),
    }),
    { intake: 0, burned: 0 }
  );

  const data = [
    { name: "Intake", value: totals.intake },
    { name: "Burned", value: totals.burned },
  ];

  return (
    <div className="overall">
      <h2 className="section-title">Overall Data</h2>
      <div className="overall__chart">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              outerRadius="70%"
              stroke="#fff"
              labelLine={false}
              label={renderPercent}
              isAnimationActive={false}
            >
              {data.map((entry, i) => (
                <Cell key={entry.name} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default OverallData;
