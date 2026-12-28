import {
  Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts';

export default function ResponsiveScoreChart({ data }) {
  return <ResponsiveContainer width="100%" height={220}>
    <BarChart data={data} margin={{ top: 10, right: 12, bottom: 0, left: -20 }}>
      <CartesianGrid strokeDasharray="3 3" vertical={false} />
      <XAxis dataKey="name" axisLine={false} tickLine={false} />
      <YAxis axisLine={false} tickLine={false} />
      <Tooltip />
      <Bar dataKey="nilai" radius={[8, 8, 0, 0]}>
        {data.map((item) => <Cell key={item.name} fill={item.name === 'TWK' ? '#2563eb' : item.name === 'TIU' ? '#8b5cf6' : '#059669'} />)}
      </Bar>
    </BarChart>
  </ResponsiveContainer>;
}
