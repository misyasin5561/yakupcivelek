/**
 * Geçmiş sayfası - işlem geçmişi ve raporlar
 */
import { useState } from 'react'
import { Calendar, Filter, Download, TrendingUp, TrendingDown, Search } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

/**
 * İşlem geçmişi verisi
 */
const transactionHistory = [
  {
    id: 1,
    date: '2024-01-15 14:30',
    type: 'buy',
    coin: 'BTC',
    amount: 0.0234,
    price: 43500,
    total: 1017.9,
    fee: 1.02,
    status: 'completed'
  },
  {
    id: 2,
    date: '2024-01-14 09:15',
    type: 'sell',
    coin: 'ETH',
    amount: 0.15,
    price: 3180,
    total: 477,
    fee: 0.48,
    status: 'completed'
  },
  {
    id: 3,
    date: '2024-01-13 16:45',
    type: 'buy',
    coin: 'BNB',
    amount: 2.5,
    price: 375,
    total: 937.5,
    fee: 0.94,
    status: 'completed'
  },
  {
    id: 4,
    date: '2024-01-12 11:20',
    type: 'buy',
    coin: 'ADA',
    amount: 500,
    price: 1.18,
    total: 590,
    fee: 0.59,
    status: 'pending'
  },
  {
    id: 5,
    date: '2024-01-11 13:30',
    type: 'sell',
    coin: 'BTC',
    amount: 0.01,
    price: 44000,
    total: 440,
    fee: 0.44,
    status: 'completed'
  }
]

/**
 * Yatırma/çekme geçmişi verisi
 */
const depositHistory = [
  {
    id: 1,
    date: '2024-01-10 10:00',
    type: 'deposit',
    method: 'Banka Kartı',
    amount: 1000,
    currency: 'USD',
    status: 'completed'
  },
  {
    id: 2,
    date: '2024-01-08 15:30',
    type: 'withdraw',
    method: 'Banka Transferi',
    amount: 500,
    currency: 'USD',
    status: 'completed'
  },
  {
    id: 3,
    date: '2024-01-05 09:15',
    type: 'deposit',
    method: 'Banka Kartı',
    amount: 2000,
    currency: 'USD',
    status: 'completed'
  }
]

export default function History() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  /**
   * İşlem filtreleme
   */
  const filteredTransactions = transactionHistory.filter(transaction => {
    const matchesSearch = transaction.coin.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || transaction.type === filterType
    const matchesStatus = filterStatus === 'all' || transaction.status === filterStatus
    return matchesSearch && matchesType && matchesStatus
  })

  /**
   * Rapor indirme
   */
  const downloadReport = () => {
    alert('Rapor indirilmeye başladı!')
  }

  /**
   * Durum badge'i
   */
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="default" className="bg-green-100 text-green-800">Tamamlandı</Badge>
      case 'pending':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Bekliyor</Badge>
      case 'failed':
        return <Badge variant="destructive">Başarısız</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">İşlem Geçmişi</h1>
              <p className="text-gray-600">Tüm kripto para işlemlerinizi görüntüleyin</p>
            </div>
            <Button onClick={downloadReport} className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Rapor İndir</span>
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Toplam İşlem</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">248</div>
              <p className="text-xs text-gray-600">Bu ay 12 işlem</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Toplam Hacim</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45,280</div>
              <p className="text-xs text-green-600">+8.2% geçen ay</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Ortalama İşlem</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$182</div>
              <p className="text-xs text-gray-600">Per transaction</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Toplam Ücret</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45.28</div>
              <p className="text-xs text-gray-600">0.1% ortalama</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="transactions" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="transactions">İşlem Geçmişi</TabsTrigger>
            <TabsTrigger value="deposits">Para Yatırma/Çekme</TabsTrigger>
          </TabsList>
          
          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <CardTitle>İşlem Geçmişi</CardTitle>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Coin ara..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tümü</SelectItem>
                        <SelectItem value="buy">Alım</SelectItem>
                        <SelectItem value="sell">Satım</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tümü</SelectItem>
                        <SelectItem value="completed">Tamamlandı</SelectItem>
                        <SelectItem value="pending">Bekliyor</SelectItem>
                        <SelectItem value="failed">Başarısız</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Tarih</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Tip</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Coin</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Miktar</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Fiyat</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Toplam</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Ücret</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Durum</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTransactions.map((transaction) => (
                        <tr key={transaction.id} className="border-b hover:bg-gray-50">
                          <td className="py-4 px-4 text-sm text-gray-600">
                            {transaction.date}
                          </td>
                          <td className="py-4 px-4">
                            <div className={`flex items-center ${
                              transaction.type === 'buy' ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {transaction.type === 'buy' ? (
                                <TrendingUp className="h-4 w-4 mr-1" />
                              ) : (
                                <TrendingDown className="h-4 w-4 mr-1" />
                              )}
                              <span className="capitalize">
                                {transaction.type === 'buy' ? 'Alım' : 'Satım'}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-4 font-semibold">
                            {transaction.coin}
                          </td>
                          <td className="py-4 px-4">
                            {transaction.amount}
                          </td>
                          <td className="py-4 px-4">
                            ${transaction.price.toLocaleString()}
                          </td>
                          <td className="py-4 px-4 font-semibold">
                            ${transaction.total.toLocaleString()}
                          </td>
                          <td className="py-4 px-4 text-sm text-gray-600">
                            ${transaction.fee}
                          </td>
                          <td className="py-4 px-4">
                            {getStatusBadge(transaction.status)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="deposits">
            <Card>
              <CardHeader>
                <CardTitle>Para Yatırma/Çekme Geçmişi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Tarih</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Tip</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Yöntem</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Miktar</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-500">Durum</th>
                      </tr>
                    </thead>
                    <tbody>
                      {depositHistory.map((deposit) => (
                        <tr key={deposit.id} className="border-b hover:bg-gray-50">
                          <td className="py-4 px-4 text-sm text-gray-600">
                            {deposit.date}
                          </td>
                          <td className="py-4 px-4">
                            <div className={`flex items-center ${
                              deposit.type === 'deposit' ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {deposit.type === 'deposit' ? (
                                <TrendingUp className="h-4 w-4 mr-1" />
                              ) : (
                                <TrendingDown className="h-4 w-4 mr-1" />
                              )}
                              <span className="capitalize">
                                {deposit.type === 'deposit' ? 'Para Yatırma' : 'Para Çekme'}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            {deposit.method}
                          </td>
                          <td className="py-4 px-4 font-semibold">
                            ${deposit.amount.toLocaleString()} {deposit.currency}
                          </td>
                          <td className="py-4 px-4">
                            {getStatusBadge(deposit.status)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  )
}