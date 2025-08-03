import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const userGrowthData = [
  { name: 'Mon', growth: 2 },
  { name: 'Tue', growth: 4 },
  { name: 'Wed', growth: 3.5 },
  { name: 'Thu', growth: 5.2 },
  { name: 'Fri', growth: 6 },
  { name: 'Sat', growth: 4.8 },
  { name: 'Sun', growth: 7 },
];

const Activechart = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Weekly User Growth (%)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={userGrowthData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            className="text-sm text-gray-600"
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            className="text-sm text-gray-600"
          />
          <Tooltip
            cursor={{ strokeDasharray: '3 3' }}
            contentStyle={{
              borderRadius: '8px',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
          />
          <Line
            type="monotone"
            dataKey="growth"
            stroke="#8B5CF6"
            strokeWidth={3}
            dot={{ r: 6, fill: '#8B5CF6' }}
            activeDot={{ r: 8, stroke: '#8B5CF6', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Activechart;
