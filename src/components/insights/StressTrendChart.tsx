'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

import type { StressLevel } from '@/types/index';

interface StressDataPoint {
  date: string;
  stressLevel: StressLevel;
}

interface StressTrendChartProps {
  data: StressDataPoint[];
}

const stressMap: Record<StressLevel, number> = {
  calm: 1,
  okay: 2,
  tense: 3,
  overwhelmed: 4,
};

const stressLabels: Record<number, string> = {
  1: 'Calm',
  2: 'Okay',
  3: 'Tense',
  4: 'Overwhelmed',
};

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
}

export default function StressTrendChart({ data }: StressTrendChartProps) {
  const chartData = data.map((d) => ({
    date: formatDate(d.date),
    level: stressMap[d.stressLevel],
  }));

  return (
    <div className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-light)" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }}
            axisLine={{ stroke: 'var(--color-border-light)' }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 4]}
            ticks={[1, 2, 3, 4]}
            tickFormatter={(val: number) => stressLabels[val] || ''}
            tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }}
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
            formatter={(value) => [stressLabels[value as number] || value, 'Stress']}
          />
          <Bar
            dataKey="level"
            fill="#E7B9A8"
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
