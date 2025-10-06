
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from '@/lib/utils';

interface TradingFormProps {
  coinName: string;
  symbol: string;
  currentPrice: number;
  onTrade?: (type: 'buy' | 'sell', amount: number, price: number) => void;
}

const TradingForm: React.FC<TradingFormProps> = ({
  coinName,
  symbol,
  currentPrice,
  onTrade
}) => {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState<string>('');
  const [total, setTotal] = useState<number>(0);
  
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
      setTotal(parseFloat(value || '0') * currentPrice);
    }
  };
  
  const handleTotalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      const totalValue = parseFloat(value || '0');
      setTotal(totalValue);
      setAmount((totalValue / currentPrice).toFixed(8));
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountValue = parseFloat(amount);
    if (amountValue > 0 && onTrade) {
      onTrade(activeTab, amountValue, currentPrice);
      setAmount('');
      setTotal(0);
    }
  };
  
  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl">{coinName} ({symbol}) 交易</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex border rounded-md overflow-hidden mb-6">
          <button
            className={`flex-1 py-2 text-center font-medium transition-colors ${
              activeTab === 'buy' ? 'bg-green-500 text-white' : 'bg-muted hover:bg-muted/80'
            }`}
            onClick={() => setActiveTab('buy')}
          >
            买入
          </button>
          <button
            className={`flex-1 py-2 text-center font-medium transition-colors ${
              activeTab === 'sell' ? 'bg-red-500 text-white' : 'bg-muted hover:bg-muted/80'
            }`}
            onClick={() => setActiveTab('sell')}
          >
            卖出
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="currentPrice">
                当前价格
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="currentPrice"
                  value={formatCurrency(currentPrice)}
                  className="w-full p-2 border rounded-md bg-muted/50"
                  disabled
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="amount">
                数量 ({symbol})
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="amount"
                  value={amount}
                  onChange={handleAmountChange}
                  placeholder="0.00"
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="total">
                总价 (USD)
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="total"
                  value={total === 0 ? '' : total.toString()}
                  onChange={handleTotalChange}
                  placeholder="0.00"
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                  USD
                </div>
              </div>
            </div>
            
            <button
              type="submit"
              className={`w-full py-3 rounded-md font-medium text-white transition-all ${
                activeTab === 'buy' 
                  ? 'bg-green-500 hover:bg-green-600' 
                  : 'bg-red-500 hover:bg-red-600'
              }`}
            >
              {activeTab === 'buy' ? '买入' : '卖出'} {symbol}
            </button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default TradingForm;
