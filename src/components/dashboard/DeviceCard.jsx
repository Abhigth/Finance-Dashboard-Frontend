import { Card } from '../ui/Card';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Shopping', value: 45, color: '#4ADE80' },
  { name: 'Utilities', value: 35, color: '#52525B' },
  { name: 'Subscriptions', value: 20, color: '#27272A' },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white text-black px-3 py-2 rounded-lg text-sm font-semibold shadow-lg relative -top-2">
        {payload[0].name}: {payload[0].value}%
        {/* tooltip arrow */}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45"></div>
      </div>
    );
  }
  return null;
};

export const DeviceCard = () => {
  return (
    <Card title="Spending by Category" className="h-full">
      <div className="flex flex-col items-center justify-center h-full relative p-2">
        
        {/* Center Text overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mb-10">
          <span className="font-outfit font-bold text-3xl text-[var(--text-primary)]">45%</span>
          <span className="text-[0.8rem] text-[var(--text-secondary)] font-geist">On Shopping</span>
        </div>

        <div className="w-full h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={95}
                stroke="var(--bg-card)"
                strokeWidth={5}
                paddingAngle={0}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} cursor={false} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-4 w-full">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }}></div>
              <div className="flex flex-col">
                <span className="text-[0.7rem] text-[var(--text-muted)] uppercase tracking-wide font-geist">{item.name}</span>
                <span className="text-sm font-semibold font-mono text-[var(--text-primary)]">{item.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
