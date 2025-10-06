
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { generateChartData } from '@/lib/utils';

interface PriceChartProps {
  coinName: string;
  symbol: string;
  days?: number;
  data?: Array<{ date: string; price: number }>;
}

const PriceChart: React.FC<PriceChartProps> = ({
  coinName,
  symbol,
  days = 30,
  data = generateChartData(days)
}) => {
  const priceChange = ((data[data.length - 1].price - data[0].price) / data[0].price) * 100;
  const isPositive = priceChange >= 0;
  
  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">{coinName} ({symbol}) 价格走势</CardTitle>
          <div className={`text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {priceChange.toFixed(2)}% {isPositive ? '↑' : '↓'}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(value) => value.substring(5)} 
                style={{ fontSize: '0.75rem' }}
              />
              <YAxis 
                tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
                style={{ fontSize: '0.75rem' }}
              />
              <Tooltip 
                formatter={(value: number) => [`$${value.toFixed(2)}`, '价格']}
                labelFormatter={(label) => `日期: ${label}`}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke={isPositive ? "#10b981" : "#ef4444"} 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default PriceChart;
