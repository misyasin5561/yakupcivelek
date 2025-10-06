
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('zh-CN', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value / 100);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('zh-CN').format(value);
}

// 生成随机走势数据
export function generateChartData(days: number = 30, volatility: number = 0.02) {
  const data = [];
  let price = 10000 + Math.random() * 50000;
  
  for (let i = 0; i < days; i++) {
    // 添加随机波动
    price = price * (1 + (Math.random() * 2 - 1) * volatility);
    
    data.push({
      date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      price: Math.round(price * 100) / 100
    });
  }
  
  return data;
}

// 生成模拟交易数据
export function generateMockTransactions(count: number = 10) {
  const types = ['买入', '卖出'];
  const coins = ['BTC', 'ETH', 'USDT', 'BNB', 'SOL', 'ADA', 'XRP'];
  const statuses = ['已完成', '处理中', '已取消'];
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `TX${Date.now().toString().slice(-4)}${i}`,
    type: types[Math.floor(Math.random() * types.length)],
    coin: coins[Math.floor(Math.random() * coins.length)],
    amount: Math.round(Math.random() * 10 * 1000) / 1000,
    price: Math.round(Math.random() * 50000 * 100) / 100,
    total: Math.round(Math.random() * 50000 * 100) / 100,
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: statuses[Math.floor(Math.random() * statuses.length)]
  }));
}

// 生成虚拟币列表数据
export function generateCoinList() {
  const coins = [
    { id: 'bitcoin', name: '比特币', symbol: 'BTC', price: 37500 + Math.random() * 5000, change24h: (Math.random() * 10) - 5, marketCap: 720000000000, volume24h: 25000000000, image: "https://pub-cdn.wisebox.ai/u/U0BGVHO7LB/web-coder/68413e9298a04ddfd9e97968/resource/4610b57e-ca1c-409a-ae66-8e26ea319f9c.jpg" },
    { id: 'ethereum', name: '以太坊', symbol: 'ETH', price: 2200 + Math.random() * 500, change24h: (Math.random() * 12) - 6, marketCap: 260000000000, volume24h: 15000000000, image: "https://pub-cdn.wisebox.ai/u/U0BGVHO7LB/web-coder/68413e9298a04ddfd9e97968/resource/e0ba02b5-647c-408e-ba5c-694a80e34def.jpg" },
    { id: 'tether', name: '泰达币', symbol: 'USDT', price: 0.99 + Math.random() * 0.02, change24h: (Math.random() * 2) - 1, marketCap: 83000000000, volume24h: 40000000000, image: "https://pub-cdn.wisebox.ai/u/U0BGVHO7LB/web-coder/68413e9298a04ddfd9e97968/resource/ed096bea-bd49-400a-bcf7-2092328d2810.jpg" },
    { id: 'binancecoin', name: '币安币', symbol: 'BNB', price: 350 + Math.random() * 50, change24h: (Math.random() * 8) - 4, marketCap: 56000000000, volume24h: 2000000000, image: "https://pub-cdn.wisebox.ai/u/U0BGVHO7LB/web-coder/68413e9298a04ddfd9e97968/resource/c19be6a4-bacc-41ae-bbfb-46ed2d94a480.jpg" },
    { id: 'solana', name: '索拉纳', symbol: 'SOL', price: 120 + Math.random() * 30, change24h: (Math.random() * 15) - 7.5, marketCap: 42000000000, volume24h: 3000000000, image: "https://pub-cdn.wisebox.ai/u/U0BGVHO7LB/web-coder/68413e9298a04ddfd9e97968/resource/00b2a4f5-da0a-4088-a7f9-7200d2e0d450.jpg" },
    { id: 'cardano', name: '卡尔达诺', symbol: 'ADA', price: 0.45 + Math.random() * 0.15, change24h: (Math.random() * 10) - 5, marketCap: 16000000000, volume24h: 800000000, image: "https://pub-cdn.wisebox.ai/u/U0BGVHO7LB/web-coder/68413e9298a04ddfd9e97968/resource/12fa900c-e9d3-4353-a8f8-ae97aa831eb5.jpg" },
    { id: 'xrp', name: '瑞波币', symbol: 'XRP', price: 0.55 + Math.random() * 0.15, change24h: (Math.random() * 9) - 4.5, marketCap: 30000000000, volume24h: 1500000000, image: "https://pub-cdn.wisebox.ai/u/U0BGVHO7LB/web-coder/68413e9298a04ddfd9e97968/resource/53cf5c9b-1fd9-43c3-9cb7-03b180af06e0.jpg" },
    { id: 'dogecoin', name: '狗狗币', symbol: 'DOGE', price: 0.08 + Math.random() * 0.04, change24h: (Math.random() * 18) - 9, marketCap: 12000000000, volume24h: 900000000, image: "https://pub-cdn.wisebox.ai/u/U0BGVHO7LB/web-coder/68413e9298a04ddfd9e97968/resource/501641ce-aa45-4fed-ac36-d76730269352.jpg" },
  ];
  
  return coins;
}
