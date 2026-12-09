import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { getLast7DayKeys } from "../utils/dates";

// Sum intake/burned per day for records dated within the last 7 calendar days.
export const getWeeklyData = (records, now = new Date()) => {
  const days = new Set(getLast7DayKeys(now));
  const totals = new Map();
  records.forEach((r) => {
    if (!days.has(r.date)) return;
    const t = totals.get(r.date) || { date: r.date, calorieIntake: 0, calorieBurned: 0 };
    t.calorieIntake += Number(r.calorieIntake) || 0;
    t.calorieBurned += Number(r.calorieBurned) || 0;
    totals.set(r.date, t);
  });
  return [...totals.values()].sort((a, b) => a.date.localeCompare(b.date));
};

function WeeklyTrends({ records }) {
  const data = getWeeklyData(records);

  if (data.length === 0) {
    return (
      <div className="weekly weekly--empty">
        <p className="muted">No data available</p>
      </div>
    );
  }

  return (
    <div className="weekly">
      <h2 className="weekly__title">Weekly Health Trends</h2>
      <div className="weekly__chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
            barGap={4}
            barCategoryGap={data.length === 1 ? "44%" : data.length <= 3 ? "30%" : "18%"}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#bdbdbd" />
            <XAxis dataKey="date" tick={{ fill: "#111", fontSize: 12 }} />
            <YAxis tick={{ fill: "#111", fontSize: 12 }} />
            <Tooltip cursor={{ fill: "rgba(255,255,255,0.15)" }} />
            <Legend />
            <Bar dataKey="calorieIntake" fill="#8884d8" />
            <Bar dataKey="calorieBurned" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default WeeklyTrends;
