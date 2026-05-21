import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import type { DailyStat } from '../types';

interface Props {
  data: DailyStat[];
  showLegend?: boolean;
}

export default function TrendChart({ data, showLegend = true }: Props) {
  const chartData = data.map(d => ({
    ...d,
    label: d.date.slice(5),
  }));

  return (
    <div style={{ width: '100%', height: 280 }}>
      <ResponsiveContainer>
        <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F0E4E4" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 13, fill: '#636E72' }}
            tickLine={false}
            axisLine={{ stroke: '#F0E4E4' }}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 13, fill: '#636E72' }}
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              fontSize: 14,
            }}
          />
          {showLegend && (
            <Legend
              wrapperStyle={{ fontSize: 14, paddingTop: 8 }}
            />
          )}
          <Line
            type="monotone"
            dataKey="waterCount"
            name="💧 饮水"
            stroke="#5B9BD5"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: '#5B9BD5' }}
          />
          <Line
            type="monotone"
            dataKey="coffeeCount"
            name="☕ 咖啡"
            stroke="#C49A6C"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: '#C49A6C' }}
          />
          <Line
            type="monotone"
            dataKey="exerciseMinutes"
            name="🏃 运动(分钟)"
            stroke="#6DBE6E"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: '#6DBE6E' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
