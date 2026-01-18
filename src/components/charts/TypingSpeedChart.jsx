import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TypingSpeedChart({ data = [] }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
        <XAxis 
          dataKey="time" 
          stroke="#6B7280"
          tickFormatter={(value) => `${Math.floor(value / 60)}m`}
        />
        <YAxis 
          stroke="#6B7280"
          label={{ value: 'WPM', angle: -90, position: 'insideLeft' }}
        />
        <Tooltip 
          contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB' }}
          formatter={(value) => [`${value} WPM`, 'Typing Speed']}
        />
        <Line 
          type="monotone" 
          dataKey="wpm" 
          stroke="#3B82F6" 
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

