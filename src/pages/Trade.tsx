/**
 * İşlem sayfası - kripto para alım satım
 */
import { useState } from 'react'
import { TrendingUp, TrendingDown, DollarSign, Activity, Calculator } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

/**
 * Mevcut kripto paralar
 */
const availableCoins = [
  { symbol: 'BTC', name: 'Bitcoin', price: 45000, change: 2.5, balance: 0.0234 },
  { symbol: 'ETH', name: 'Ethereum', price: 3200, change: -1.2, balance: 0.456 },
  { symbol: 'BNB', name: 'Binance Coin', price: 380, change: 4.8, balance: 2.1 },
  { symbol: 'ADA', name: 'Cardano', price: 1.2, change: 1.5, balance: 1000 },
]

export default function Trade() {
  const [selectedCoin, setSelectedCoin] = useState('BTC')
  const [amount, setAmount] = useState('')
  const [price, setPrice] = useState('')
  const [orderType, setOrderType] = useState('market')
  const [activeTab, setActiveTab] = useState('buy')

  const currentCoin = availableCoins.find(coin => coin.symbol === selectedCoin)
  const usdBalance = 5000 // Mock USD balance

  /**
   * İşlem hesaplama
   */
  const calculateTotal = () => {
    const amountNum = parseFloat(amount) || 0
    const priceNum = orderType === 'market' ? (currentCoin?.price || 0) : (parseFloat(price) || 0)
    return amountNum * priceNum
  }

  /**
   * İşlem gerçekleştirme
   */
  const handleTrade = () => {
    if (!amount || (orderType === 'limit' && !price)) {
      alert('Lütfen tüm alanları doldurun.')
      return
    }

    const total = calculateTotal()
    const action = activeTab === 'buy' ? 'satın alma' : 'satma'
    
    if (confirm(`${amount} ${selectedCoin} ${action} işlemini onaylıyor musunuz?`)) {
      alert(`İşlem başarılı! ${amount} ${selectedCoin} ${activeTab === 'buy' ? 'satın alındı' : 'satıldı'}.`)
      setAmount('')
      setPrice('')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Kripto Para İşlemi</h1>
          <p className="text-gray-600">Güvenli ve hızlı kripto para alım satım platformu</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Trading Panel */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  İşlem Paneli
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="buy" className="text-green-600">Satın Al</TabsTrigger>
                    <TabsTrigger value="sell" className="text-red-600">Sat</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="buy" className="space-y-4">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Coin Seçin</label>
                        <Select value={selectedCoin} onValueChange={setSelectedCoin}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {availableCoins.map(coin => (
                              <SelectItem key={coin.symbol} value={coin.symbol}>
                                {coin.name} ({coin.symbol})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block">İşlem Tipi</label>
                        <Select value={orderType} onValueChange={setOrderType}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="market">Piyasa Fiyatı</SelectItem>
                            <SelectItem value="limit">Limit Fiyatı</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {orderType === 'limit' && (
                        <div>
                          <label className="text-sm font-medium mb-2 block">Limit Fiyatı (USD)</label>
                          <Input
                            type="number"
                            placeholder="Fiyat girin"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                          />
                        </div>
                      )}

                      <div>
                        <label className="text-sm font-medium mb-2 block">Miktar ({selectedCoin})</label>
                        <Input
                          type="number"
                          placeholder="Miktar girin"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                        />
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-gray-600">Toplam Tutar:</span>
                          <span className="font-semibold">${calculateTotal().toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-gray-600">Kullanılabilir Bakiye:</span>
                          <span className="font-semibold">${usdBalance.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">İşlem Ücreti (0.1%):</span>
                          <span className="font-semibold">${(calculateTotal() * 0.001).toFixed(2)}</span>
                        </div>
                      </div>

                      <Button 
                        onClick={handleTrade}
                        className="w-full bg-green-600 hover:bg-green-700"
                        disabled={!amount || (orderType === 'limit' && !price)}
                      >
                        {selectedCoin} Satın Al
                      </Button>
                    </div>
                  </TabsContent>

                  <TabsContent value="sell" className="space-y-4">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Coin Seçin</label>
                        <Select value={selectedCoin} onValueChange={setSelectedCoin}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {availableCoins.map(coin => (
                              <SelectItem key={coin.symbol} value={coin.symbol}>
                                {coin.name} ({coin.symbol})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block">İşlem Tipi</label>
                        <Select value={orderType} onValueChange={setOrderType}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="market">Piyasa Fiyatı</SelectItem>
                            <SelectItem value="limit">Limit Fiyatı</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {orderType === 'limit' && (
                        <div>
                          <label className="text-sm font-medium mb-2 block">Limit Fiyatı (USD)</label>
                          <Input
                            type="number"
                            placeholder="Fiyat girin"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                          />
                        </div>
                      )}

                      <div>
                        <label className="text-sm font-medium mb-2 block">Miktar ({selectedCoin})</label>
                        <Input
                          type="number"
                          placeholder="Miktar girin"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          max={currentCoin?.balance}
                        />
                        <div className="text-sm text-gray-500 mt-1">
                          Kullanılabilir: {currentCoin?.balance} {selectedCoin}
                        </div>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-gray-600">Alacağınız Tutar:</span>
                          <span className="font-semibold">${calculateTotal().toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">İşlem Ücreti (0.1%):</span>
                          <span className="font-semibold">${(calculateTotal() * 0.001).toFixed(2)}</span>
                        </div>
                      </div>

                      <Button 
                        onClick={handleTrade}
                        className="w-full bg-red-600 hover:bg-red-700"
                        disabled={!amount || (orderType === 'limit' && !price)}
                      >
                        {selectedCoin} Sat
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Prices */}
            <Card>
              <CardHeader>
                <CardTitle>Güncel Fiyatlar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {availableCoins.map(coin => (
                    <div key={coin.symbol} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="font-semibold">{coin.symbol}</div>
                        <div className="text-sm text-gray-500">{coin.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">${coin.price.toLocaleString()}</div>
                        <div className={`text-sm ${
                          coin.change >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {coin.change >= 0 ? '+' : ''}{coin.change}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Balance */}
            <Card>
              <CardHeader>
                <CardTitle>Bakiyelerim</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">USD</span>
                    <span className="font-semibold">${usdBalance.toLocaleString()}</span>
                  </div>
                  {availableCoins.map(coin => (
                    <div key={coin.symbol} className="flex justify-between items-center">
                      <span className="font-medium">{coin.symbol}</span>
                      <div className="text-right">
                        <div className="font-semibold">{coin.balance}</div>
                        <div className="text-sm text-gray-500">
                          ${(coin.balance * coin.price).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Trading Tips */}
            <Card>
              <CardHeader>
                <CardTitle>İşlem İpuçları</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <Alert>
                    <AlertDescription>
                      Piyasa fiyatı ile anında işlem yapabilir, limit fiyatı ile belirlediğiniz fiyattan işlem yapabilirsiniz.
                    </AlertDescription>
                  </Alert>
                  <div className="text-gray-600">
                    • İşlem ücreti %0.1'dir
                    • Piyasa fiyatı sürekli güncellenir
                    • Risk yönetimi için stop-loss kullanın
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}