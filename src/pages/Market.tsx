/**
 * Piyasa sayfası - kripto para piyasa verileri
 */
import { useState } from 'react'
import { Search, TrendingUp, TrendingDown, Star, RefreshCw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

/**
 * Kripto para piyasa verileri
 */
const marketData = [
  {
    id: 1,
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 45000,
    change24h: 2.5,
    volume: 28500000000,
    marketCap: 880000000000,
    icon: '₿',
    isFavorite: true
  },
  {
    id: 2,
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3200,
    change24h: -1.2,
    volume: 18500000000,
    marketCap: 385000000000,
    icon: 'Ξ',
    isFavorite: false
  },
  {
    id: 3,
    name: 'Binance Coin',
    symbol: 'BNB',
    price: 380,
    change24h: 4.8,
    volume: 2500000000,
    marketCap: 58000000000,
    icon: '🟡',
    isFavorite: true
  },
  {
    id: 4,
    name: 'Cardano',
    symbol: 'ADA',
    price: 1.2,
    change24h: 1.5,
    volume: 1200000000,
    marketCap: 38000000000,
    icon: '🔵',
    isFavorite: false
  },
  {
    id: 5,
    name: 'Solana',
    symbol: 'SOL',
    price: 95,
    change24h: 8.2,
    volume: 1800000000,
    marketCap: 42000000000,
    icon: '🟣',
    isFavorite: false
  },
  {
    id: 6,
    name: 'Polygon',
    symbol: 'MATIC',
    price: 1.85,
    change24h: -2.1,
    volume: 850000000,
    marketCap: 18000000000,
    icon: '🟪',
    isFavorite: false
  }
]

export default function Market() {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('marketCap')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [favorites, setFavorites] = useState<Set<number>>(new Set([1, 3]))

  /**
   * Arama filtresi
   */
  const filteredData = marketData.filter(coin =>
    coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  )

  /**
   * Sıralama fonksiyonu
   */
  const sortedData = [...filteredData].sort((a, b) => {
    const aValue = a[sortBy as keyof typeof a]
    const bValue = b[sortBy as keyof typeof b]
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue
    }
    return 0
  })

  /**
   * Favori değiştirme fonksiyonu
   */
  const toggleFavorite = (id: number) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(id)) {
      newFavorites.delete(id)
    } else {
      newFavorites.add(id)
    }
    setFavorites(newFavorites)
  }

  /**
   * Sayı formatı
   */
  const formatNumber = (num: number) => {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1) + 'B'
    }
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Kripto Para Piyasası</h1>
          <p className="text-gray-600">Canlı kripto para fiyatları ve piyasa verileri</p>
        </div>

        {/* Market Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Toplam Piyasa Değeri</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$1.8T</div>
              <p className="text-xs text-green-600">+3.2% 24h</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">24h İşlem Hacmi</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$89.2B</div>
              <p className="text-xs text-red-600">-1.8% 24h</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Bitcoin Dominansı</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">48.9%</div>
              <p className="text-xs text-gray-600">+0.3% 24h</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Aktif Coinler</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2,847</div>
              <p className="text-xs text-gray-600">+12 yeni</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Controls */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 max-w-sm">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Coin ara..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={sortBy === 'marketCap' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSortBy('marketCap')}
                >
                  Piyasa Değeri
                </Button>
                <Button
                  variant={sortBy === 'volume' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSortBy('volume')}
                >
                  Hacim
                </Button>
                <Button
                  variant={sortBy === 'change24h' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSortBy('change24h')}
                >
                  24h Değişim
                </Button>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-500">#</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Coin</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Fiyat</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">24h Değişim</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Hacim</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Piyasa Değeri</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Favori</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedData.map((coin, index) => (
                    <tr key={coin.id} className="border-b hover:bg-gray-50">
                      <td className="py-4 px-4 text-gray-600">{index + 1}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="text-2xl">{coin.icon}</div>
                          <div>
                            <div className="font-semibold">{coin.name}</div>
                            <div className="text-sm text-gray-500">{coin.symbol}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-semibold">
                        ${coin.price.toLocaleString()}
                      </td>
                      <td className="py-4 px-4">
                        <div className={`flex items-center ${
                          coin.change24h >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {coin.change24h >= 0 ? (
                            <TrendingUp className="h-4 w-4 mr-1" />
                          ) : (
                            <TrendingDown className="h-4 w-4 mr-1" />
                          )}
                          <span>{Math.abs(coin.change24h)}%</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        ${formatNumber(coin.volume)}
                      </td>
                      <td className="py-4 px-4">
                        ${formatNumber(coin.marketCap)}
                      </td>
                      <td className="py-4 px-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleFavorite(coin.id)}
                        >
                          <Star
                            className={`h-4 w-4 ${
                              favorites.has(coin.id) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'
                            }`}
                          />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  )
}