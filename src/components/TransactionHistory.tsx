
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from '@/lib/utils';

export interface Transaction {
  id: string;
  type: string;
  coin: string;
  amount: number;
  price: number;
  total: number;
  date: string;
  status: string;
}

interface TransactionHistoryProps {
  transactions: Transaction[];
}

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions }) => {
  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl">交易历史</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-3 px-4 text-left font-medium text-muted-foreground">交易 ID</th>
                <th className="py-3 px-4 text-left font-medium text-muted-foreground">类型</th>
                <th className="py-3 px-4 text-left font-medium text-muted-foreground">币种</th>
                <th className="py-3 px-4 text-right font-medium text-muted-foreground">数量</th>
                <th className="py-3 px-4 text-right font-medium text-muted-foreground">价格</th>
                <th className="py-3 px-4 text-right font-medium text-muted-foreground">总额</th>
                <th className="py-3 px-4 text-right font-medium text-muted-foreground">日期</th>
                <th className="py-3 px-4 text-right font-medium text-muted-foreground">状态</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id} className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4 text-left font-mono text-xs">{tx.id}</td>
                  <td className={`py-3 px-4 text-left font-medium ${tx.type === '买入' ? 'text-green-500' : 'text-red-500'}`}>
                    {tx.type}
                  </td>
                  <td className="py-3 px-4 text-left">{tx.coin}</td>
                  <td className="py-3 px-4 text-right">{tx.amount.toFixed(6)}</td>
                  <td className="py-3 px-4 text-right">{formatCurrency(tx.price)}</td>
                  <td className="py-3 px-4 text-right font-medium">{formatCurrency(tx.total)}</td>
                  <td className="py-3 px-4 text-right text-muted-foreground">
                    {new Date(tx.date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span 
                      className={`inline-block px-2 py-1 text-xs rounded-full ${
                        tx.status === '已完成' 
                          ? 'bg-green-100 text-green-800' 
                          : tx.status === '处理中' 
                            ? 'bg-blue-100 text-blue-800' 
                            : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default TransactionHistory;
