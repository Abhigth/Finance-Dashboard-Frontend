import { Card } from '../ui/Card';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useState } from 'react';
import { formatCurrency } from '../../utils/formatCurrency';

const generateData = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map(day => ({
    name: day,
    sales: Math.floor(Math.random() * 5000) + 1000
  }));
};

const data = generateData();

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--bg-root)] border border-[var(--border)] text-white px-3 py-1.5 rounded-full text-xs font-mono shadow-xl relative -top-4 shadow-black/50">
        {label}: {formatCurrency(payload[0].value)}
      </div>
    );
  }
  return null;
};

export const ProductViewChart = () => {
  const [activeIndex, setActiveIndex] = useState(data.length - 1); // Default to last item

  return (
    <Card title="Revenue View">
      <div className="h-[280px] mt-4 w-full px-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'var(--text-muted)', fontSize: 12, fontFamily: 'var(--font-mono)' }} 
              dy={10}
            />
            <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
            <Bar 
              dataKey="sales" 
              radius={[6, 6, 6, 6]}
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={activeIndex === index ? 'var(--accent-green)' : '#3A3A3D'} 
                  className="transition-all duration-300 ease-out"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
