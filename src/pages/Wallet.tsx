/**
 * Cüzdan sayfası - kripto para bakiye ve yönetimi
 */
import { useState } from 'react'
import { Wallet, Send, Download, Eye, EyeOff, Copy, QrCode, Plus, Minus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

/**
 * Cüzdan bakiye verileri
 */
const walletData = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    balance: 0.0234,
    price: 45000,
    value: 1053,
    change: 2.5,
    address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    icon: '₿'
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    balance: 0.456,
    price: 3200,
    value: 1459.2,
    change: -1.2,
    address: '0x742d35Cc6634C0532925a3b8D345F7FF4d5e7Efb',
    icon: 'Ξ'
  },
  {
    symbol: 'BNB',
    name: 'Binance Coin',
    balance: 2.1,
    price: 380,
    value: 798,
    change: 4.8,
    address: 'bnb1grpf0955h0ykzusd8xzfvfqf5d4l5vyad4z9ac',
    icon: '🟡'
  },
  {
    symbol: 'USDT',
    name: 'Tether',
    balance: 1500,
    price: 1,
    value: 1500,
    change: 0.0,
    address: 'TYASr5UV6HEcXatwdFcQYjjmZ8xFjBkDT4',
    icon: '💵'
  }
]

export default function Wallet() {
  const [showBalances, setShowBalances] = useState(true)
  const [selectedCoin, setSelectedCoin] = useState('')
  const [amount, setAmount] = useState('')
  const [recipient, setRecipient] = useState('')

  const totalValue = walletData.reduce((sum, coin) => sum + coin.value, 0)

  /**
   * Adres kopyalama fonksiyonu
   */
  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address)
    alert('Adres kopyalandı!')
  }

  /**
   * Gönderim fonksiyonu
   */
  const handleSend = () => {
    if (!selectedCoin || !amount || !recipient) {
      alert('Lütfen tüm alanları doldurun.')
      return
    }

    if (confirm(`${amount} ${selectedCoin} gönderimini onaylıyor musunuz?`)) {
      alert('Gönderim başarıyla tamamlandı!')
      setAmount('')
      setRecipient('')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Cüzdanım</h1>
              <p className="text-gray-600">Kripto para bakiyelerinizi yönetin</p>
            </div>
            <Button
              variant="outline"
              onClick={() => setShowBalances(!showBalances)}
              className="flex items-center space-x-2"
            >
              {showBalances ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              <span>{showBalances ? 'Gizle' : 'Göster'}</span>
            </Button>
          </div>
        </div>

        {/* Total Balance */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Wallet className="h-5 w-5 mr-2" />
              Toplam Bakiye
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 mb-2">
              {showBalances ? `$${totalValue.toLocaleString()}` : '*****'}
            </div>
            <div className="text-sm text-gray-600">
              Son 24 saatte +$125.50 (+2.4%)
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Wallet Balance */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Bakiyelerim</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {walletData.map(coin => (
                    <div key={coin.symbol} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{coin.icon}</div>
                        <div>
                          <div className="font-semibold">{coin.name}</div>
                          <div className="text-sm text-gray-500">{coin.symbol}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">
                          {showBalances ? coin.balance.toFixed(4) : '*****'} {coin.symbol}
                        </div>
                        <div className="text-sm text-gray-500">
                          {showBalances ? `$${coin.value.toLocaleString()}` : '*****'}
                        </div>
                        <div className={`text-xs ${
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
          </div>

          {/* Wallet Actions */}
          <div>
            <Tabs defaultValue="send" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="send">Gönder</TabsTrigger>
                <TabsTrigger value="receive">Al</TabsTrigger>
                <TabsTrigger value="deposit">Yatır</TabsTrigger>
              </TabsList>
              
              <TabsContent value="send">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Send className="h-5 w-5 mr-2" />
                      Kripto Gönder
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Coin Seç</label>
                      <select 
                        className="w-full p-2 border rounded-md"
                        value={selectedCoin}
                        onChange={(e) => setSelectedCoin(e.target.value)}
                      >
                        <option value="">Coin seçin</option>
                        {walletData.map(coin => (
                          <option key={coin.symbol} value={coin.symbol}>
                            {coin.name} ({coin.symbol})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Miktar</label>
                      <Input
                        type="number"
                        placeholder="Gönderilecek miktar"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Alıcı Adresi</label>
                      <Input
                        placeholder="Alıcı cüzdan adresi"
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                      />
                    </div>

                    <Alert>
                      <AlertDescription>
                        Gönderim işlemi geri alınamaz. Lütfen adresin doğru olduğundan emin olun.
                      </AlertDescription>
                    </Alert>

                    <Button onClick={handleSend} className="w-full">
                      Gönder
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="receive">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Download className="h-5 w-5 mr-2" />
                      Kripto Al
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-sm text-gray-600 mb-4">
                      Kripto para almak için aşağıdaki adreslerden birini kullanın:
                    </div>
                    
                    {walletData.map(coin => (
                      <div key={coin.symbol} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-lg">{coin.icon}</span>
                            <span className="font-semibold">{coin.name}</span>
                          </div>
                          <Badge variant="secondary">{coin.symbol}</Badge>
                        </div>
                        <div className="bg-gray-50 p-2 rounded text-sm font-mono break-all">
                          {coin.address}
                        </div>
                        <div className="flex space-x-2 mt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyAddress(coin.address)}
                          >
                            <Copy className="h-4 w-4 mr-1" />
                            Kopyala
                          </Button>
                          <Button variant="outline" size="sm">
                            <QrCode className="h-4 w-4 mr-1" />
                            QR Kod
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="deposit">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Plus className="h-5 w-5 mr-2" />
                      Para Yatır
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-sm text-gray-600 mb-4">
                      Banka kartı veya banka transferi ile para yatırabilirsiniz.
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Button className="h-20 flex flex-col items-center justify-center">
                        <Plus className="h-6 w-6 mb-2" />
                        <span>Banka Kartı</span>
                      </Button>
                      <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                        <Download className="h-6 w-6 mb-2" />
                        <span>Banka Transferi</span>
                      </Button>
                    </div>

                    <Alert>
                      <AlertDescription>
                        Minimum yatırım tutarı $10'dur. Para yatırma işlemi 5-10 dakika sürebilir.
                      </AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}