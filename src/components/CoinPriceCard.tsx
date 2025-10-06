
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDown, ArrowUp } from "lucide-react";
import { formatCurrency } from '@/lib/utils';

interface CoinPriceCardProps {
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  image: string;
}

const CoinPriceCard: React.FC<CoinPriceCardProps> = ({
  name,
  symbol,
  price,
  change24h,
  image
}) => {
  const isPositive = change24h >= 0;
  
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
      <CardHeader className="p-4 flex flex-row items-center justify-between bg-muted/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden">
            <img src={image} alt={symbol} className="object-cover w-full h-full" />
          </div>
          <CardTitle className="text-base font-medium">
            {name} <span className="text-xs font-normal text-muted-foreground ml-1">({symbol})</span>
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex flex-col">
          <span className="text-2xl font-bold">{formatCurrency(price)}</span>
          <div className={`flex items-center mt-1 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {isPositive ? <ArrowUp className="w-4 h-4 mr-1" /> : <ArrowDown className="w-4 h-4 mr-1" />}
            <span className="text-sm font-medium">{change24h.toFixed(2)}%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CoinPriceCard;
