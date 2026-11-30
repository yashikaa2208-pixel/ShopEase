import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart as RBarChart, Bar, Cell, PieChart, Pie,
} from "recharts";
import { money } from "./data";

const AXIS = { fontSize: 11, fill: "#98a0ad" };
const short = (n) => (n >= 1000 ? `₹${Math.round(n / 1000)}k` : `₹${n}`);

function MoneyTip({ active, payload, label, showSales }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="sd-tipbox">
      <strong>{money(d.value)}</strong>
      <small>{showSales ? `${d.sales} sales` : label}</small>
    </div>
  );
}

export function LineChart({ data, color = "#f5b400", showSales = true, height = 260 }) {
  const id = "grad" + color.slice(1);
  return (
    <div className="sd-chart" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.22} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#eceef2" strokeDasharray="3 4" vertical={false} />
          <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={false} />
          <YAxis tick={AXIS} tickLine={false} axisLine={false} tickFormatter={short} width={48} />
          <Tooltip content={<MoneyTip showSales={showSales} />} cursor={{ stroke: "#d6d9df" }} />
          <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2.5} fill={`url(#${id})`}
            activeDot={{ r: 5, fill: "#fff", stroke: color, strokeWidth: 2.5 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Donut({ parts, size = 190, thickness = 16, center }) {
  return (
    <div className="sd-donut" style={{ width: size, height: size }}>
      <PieChart width={size} height={size}>
        <Pie data={parts} dataKey="value" nameKey="label" innerRadius={size / 2 - thickness - 2} outerRadius={size / 2 - 2}
          startAngle={90} endAngle={-270} paddingAngle={3} cornerRadius={thickness / 2} stroke="none">
          {parts.map((p) => <Cell key={p.label} fill={p.color} />)}
        </Pie>
      </PieChart>
      <div className="sd-donut-center">{center}</div>
    </div>
  );
}

export function BarChart({ data, color = "#f5b400", height = 230 }) {
  return (
    <div className="sd-chart" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RBarChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#eceef2" strokeDasharray="3 4" vertical={false} />
          <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={false} />
          <YAxis tick={AXIS} tickLine={false} axisLine={false} width={32} />
          <Tooltip cursor={{ fill: "#f4f6fa" }} />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={36}>
            {data.map((d) => <Cell key={d.label} fill={d.color || color} />)}
          </Bar>
        </RBarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function HBars({ data, color = "#f5b400" }) {
  return (
    <div className="sd-chart" style={{ height: data.length * 46 }}>
      <ResponsiveContainer width="100%" height="100%">
        <RBarChart data={data} layout="vertical" margin={{ top: 0, right: 24, left: 0, bottom: 0 }}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="label" tick={{ fontSize: 12, fill: "#333" }} tickLine={false} axisLine={false} width={160} />
          <Tooltip cursor={{ fill: "#f4f6fa" }} />
          <Bar dataKey="value" fill={color} radius={6} barSize={12} background={{ fill: "#eef0f4", radius: 6 }} label={{ position: "right", fontSize: 12, fontWeight: 700, fill: "#111" }} />
        </RBarChart>
      </ResponsiveContainer>
    </div>
  );
}
