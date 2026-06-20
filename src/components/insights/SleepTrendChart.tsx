'use client';

import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

interface SleepDataPoint {
  date: string;
  hours: number;
}

interface SleepTrendChartProps {
  data: SleepDataPoint[];
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
}

export default function SleepTrendChart({ data }: SleepTrendChartProps) {
  const chartData = data.map((d) => ({
    date: formatDate(d.date),
    hours: d.hours,
  }));

  return (
    <div className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-light)" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }}
            axisLine={{ stroke: 'var(--color-border-light)' }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 12]}
            tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }}
            axisLine={{ stroke: 'var(--color-border-light)' }}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--color-bg-card)',
              border: '1px solid var(--color-border-default)',
              borderRadius: '8px',
              fontSize: '13px',
            }}
            labelStyle={{ color: 'var(--color-text-secondary)' }}
            formatter={(value) => [`${value}h`, 'Sleep']}
          />
          <Area
            type="monotone"
            dataKey="hours"
            stroke="#C9DDF2"
            strokeWidth={2}
            fill="#C9DDF2"
            fillOpacity={0.15}
            dot={{ r: 4, fill: '#C9DDF2', strokeWidth: 0 }}
            activeDot={{ r: 6, fill: '#9DB8E8' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
