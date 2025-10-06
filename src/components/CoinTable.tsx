
import React from 'react';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { ArrowDown, ArrowUp } from 'lucide-react';

interface Coin {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  image: string;
}

interface CoinTableProps {
  coins: Coin[];
  onSelectCoin?: (coin: Coin) => void;
}

const CoinTable: React.FC<CoinTableProps> = ({ coins, onSelectCoin }) => {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[800px] text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-3 px-4 text-left font-medium text-muted-foreground">#</th>
            <th className="py-3 px-4 text-left font-medium text-muted-foreground">名称</th>
            <th className="py-3 px-4 text-right font-medium text-muted-foreground">价格</th>
            <th className="py-3 px-4 text-right font-medium text-muted-foreground">24h 涨跌幅</th>
            <th className="py-3 px-4 text-right font-medium text-muted-foreground">市值</th>
            <th className="py-3 px-4 text-right font-medium text-muted-foreground">24h 成交量</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin, index) => (
            <tr 
              key={coin.id} 
              className="border-b hover:bg-muted/50 cursor-pointer transition-colors"
              onClick={() => onSelectCoin && onSelectCoin(coin)}
            >
              <td className="py-4 px-4 text-left">{index + 1}</td>
              <td className="py-4 px-4 text-left">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full overflow-hidden">
                    <img src={coin.image} alt={coin.symbol} className="object-cover w-full h-full" />
                  </div>
                  <div>
                    <div className="font-medium">{coin.name}</div>
                    <div className="text-xs text-muted-foreground">{coin.symbol}</div>
                  </div>
                </div>
              </td>
              <td className="py-4 px-4 text-right font-medium">{formatCurrency(coin.price)}</td>
              <td className={`py-4 px-4 text-right font-medium ${coin.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                <div className="flex items-center justify-end gap-1">
                  {coin.change24h >= 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                  {Math.abs(coin.change24h).toFixed(2)}%
                </div>
              </td>
              <td className="py-4 px-4 text-right text-muted-foreground">{formatCurrency(coin.marketCap / 1000000000)}B</td>
              <td className="py-4 px-4 text-right text-muted-foreground">{formatCurrency(coin.volume24h / 1000000000)}B</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CoinTable;
