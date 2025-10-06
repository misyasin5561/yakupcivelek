/**
 * Medya haberleri sayfası bileşeni
 */
import React, { useState, useEffect } from 'react'
import { Calendar, ExternalLink, Play, User, Filter, Search } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useTranslation } from 'react-i18next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

/**
 * Medya haberleri verisi
 */
const mediaNews = [
  {
    id: 1,
    title: "Annelerimizin Huzur Evlerine Gitmesi Büyük Bir Ayıp",
    excerpt: "Bartın Üniversitesi İslami İlimler Fakültesi Dekanı olarak Anneler Günü'nde yaptığı önemli açıklamalar.",
    content: "Prof. Dr. Yakup Civelek, Anneler Günü dolayısıyla yaptığı açıklamada, anne-çocuk ilişkisinin önemine ve modern çağda karşılaştığımız sorunlara değindi...",
    source: "Hürriyet Gazetesi",
    date: "2024-05-12",
    type: "haber",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/b5f5ef6d-5504-44a8-97b5-6657084f86a9.jpg",
    url: "https://www.hurriyet.com.tr/yerel-haberler/bartin/prof-dr-yakup-civelek-annelerimizin-huzur-evlerine-gitmesi-buyuk-bir-ayip-37107510",
    featured: true
  },
  {
    id: 2,
    title: "Yabancı Dil ve Lehçelerde Dini Yayıncılık",
    excerpt: "Diyanet TV'de yayınlanan Farklı Bakış programının 341. bölümünde konuk oldu.",
    content: "Yabancı dil ve lehçelerde dini yayıncılık konusundaki görüşlerini paylaştığı televizyon programı...",
    source: "Diyanet TV",
    date: "2024-03-15",
    type: "video",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/42b2ea77-9081-4721-abd1-21ce8a4de3dc.jpg",
    url: "https://diyanet.tv/farkli-bakis/video/yabanci-dil-ve-lehcelerde-dini-yayincilik-farkli-bakis-341-bolum",
    featured: true
  },
  {
    id: 3,
    title: "Davranışlarımız: İlahi Rehberliğin Evrensel Boyutu",
    excerpt: "Davranışlarımızın ilahi rehberlikle olan ilişkisini ele alan kapsamlı makale.",
    content: "İnsan davranışlarının İslami perspektiften değerlendirilmesi ve evrensel boyutları üzerine derinlemesine analiz...",
    source: "Habername.com",
    date: "2024-02-20",
    type: "makale",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/3ecbf124-6217-4ac2-8989-5c9746d21e51.jpg",
    url: "https://www.habername.com/yazi-davranislarimiz-ilahi-rehberligin-evrensel-boyutu-14503.htm",
    featured: false
  },
  {
    id: 4,
    title: "Yabancı Dil Öğretiminde Asıl Mesele: Öğrenmeyi Öğretmek",
    excerpt: "Yabancı dil eğitimindeki sorunlara ve öğrenme stratejilerine dikkat çekilen yazı.",
    content: "Dil öğretiminde karşılaşılan temel sorunlar ve etkili öğrenme yöntemleri üzerine uzman görüşleri...",
    source: "Habername.com",
    date: "2024-01-25",
    type: "makale",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/bc0f4e1b-90bd-4eb3-b2c1-92757e6fcd55.jpg",
    url: "https://www.habername.com/yazi-yabanci-dil-ogretiminde-asil-mesele-ogrenmeyi-ogretmek-14124.htm",
    featured: true
  },
  {
    id: 5,
    title: "İslam'ın Işığında Günlük Hayat - 5",
    excerpt: "Akrabalık bağları ve güncel sorunlar üzerine kaleme alınmış makale.",
    content: "İslami değerler çerçevesinde günlük hayattaki sosyal ilişkilerin ve akrabalık bağlarının önemi...",
    source: "Habername.com",
    date: "2024-01-18",
    type: "makale",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/f4831a94-c2c1-4e70-9708-f0d389d523fc.jpg",
    url: "https://www.habername.com/yazi-islamin-isiginda-gunluk-hayat-5-14233.htm",
    featured: false
  },
  {
    id: 6,
    title: "Yabancı Dil Eğitim Forumu'na Katıldı",
    excerpt: "Ankara Hacı Bayram Veli Üniversitesi İlahiyat Fakültesi'nden forum katılımı.",
    content: "Öğretim üyesi Prof. Dr. Yakup Civelek, yabancı dil eğitimi konusundaki foruma katılarak deneyimlerini paylaştı...",
    source: "AHBVÜ İlahiyat Fakültesi",
    date: "2024-01-12",
    type: "duyuru",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/faa55632-888c-49e1-be18-e34872da3ad8.jpg",
    url: "https://aybu.edu.tr/ilahiyat/en/haber/8999",
    featured: false
  },
  {
    id: 7,
    title: "Diyanet Akademisi Başkanı'na Ziyaret",
    excerpt: "İslami İlimler Fakültesi Dekanı olarak Diyanet Akademisi Başkanı Kaan'ı ziyaret etti.",
    content: "Akademik işbirliği ve ortak projeler konusunda görüşmeler yapılan ziyaret...",
    source: "Diyanet Akademisi",
    date: "2023-12-15",
    type: "duyuru",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/86fe1876-208a-4adb-9880-8b452d76c377.jpg",
    url: "https://diyanetakademi.diyanet.gov.tr/Detay/336/islami-ilimler-fak%C3%BCltesi-dekan%C4%B1-profdr-yakup-civelek-diyanet-akademisi-ba%C5%9Fkan%C4%B1-kaan'%C4%B1---ziyaret-etti",
    featured: false
  },
  {
    id: 8,
    title: "Eğitim-Bir-Sen Bartın Şubesi'nden Ziyaret",
    excerpt: "İslami İlimler Fakültesi Dekanı Prof. Dr. Yakup Civelek'e yapılan ziyaret.",
    content: "Sendika temsilcileri tarafından gerçekleştirilen ziyarette eğitim konuları ele alındı...",
    source: "Eğitim-Bir-Sen Bartın",
    date: "2023-11-20",
    type: "duyuru",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/7ded9ae6-93cb-46e8-baea-d474bb8e62dd.jpg",
    url: "https://bartin1.ebs.org.tr/haber/islami-ilimler-fakultesi-dekani-prof-dr-yakup-civeleke-ziyaret/10574",
    featured: false
  },
  {
    id: 9,
    title: "Tanı-Yorum 4. Bölüm - Arap Dili ve Belagatı",
    excerpt: "YouTube'da yayınlanan söyleşi programında Arap dili ve belagatı konularını ele aldı.",
    content: "Arap dili ve belagatı öğretim üyesi olarak katıldığı söyleşi programında dil öğretimi ve belağat konularını işledi...",
    source: "YouTube",
    date: "2023-10-25",
    type: "video",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/4ce993b8-6a14-4845-99c1-ce13653eee53.jpg",
    url: "https://www.youtube.com/watch?v=Oxaa974uUOo",
    featured: true
  }
]

/**
 * Medya türleri
 */
const mediaTypes = ['Tümü', 'Haber', 'Makale', 'Video', 'Duyuru']

export default function Media() {
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('Tümü')
  
  useEffect(() => {
    document.title = 'Basın-Medya - Prof. Dr. Yakup Civelek'
  }, [])

  /**
   * Medya haberlerini filtrele
   */
  const filteredNews = mediaNews.filter(news => {
    const matchesSearch = news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         news.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === 'Tümü' || news.type === selectedType.toLowerCase()
    return matchesSearch && matchesType
  })

  /**
   * Öne çıkan haberler
   */
  const featuredNews = mediaNews.filter(news => news.featured)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Basın-Medya
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Basın ve medyada yer alan haberler, röportajlar, televizyon programları ve akademik duyurular.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Haberlerde ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 items-center">
            <Filter className="h-4 w-4 text-gray-500" />
            {mediaTypes.map((type) => (
              <Button
                key={type}
                variant={selectedType === type ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedType(type)}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured News */}
        {searchTerm === '' && selectedType === 'Tümü' && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Öne Çıkan Haberler</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredNews.map((news) => (
                <Card key={news.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{news.type}</Badge>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(news.date).toLocaleDateString('tr-TR')}
                      </div>
                    </div>
                    <CardTitle className="line-clamp-2">{news.title}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {news.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <User className="h-3 w-3 mr-1" />
                        {news.source}
                      </div>
                      <div className="flex space-x-2">
                        {news.type === 'video' && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={news.url} target="_blank" rel="noopener noreferrer">
                              <Play className="h-3 w-3 mr-1" />
                              İzle
                            </a>
                          </Button>
                        )}
                        <Button variant="outline" size="sm" asChild>
                          <a href={news.url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3 w-3 mr-1" />
                            Detay
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All News */}
        <div>
          <h2 className="text-2xl font-bold mb-6">
            {searchTerm || selectedType !== 'Tümü' ? 'Arama Sonuçları' : 'Tüm Haberler'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((news) => (
              <Card key={news.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{news.type}</Badge>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(news.date).toLocaleDateString('tr-TR')}
                    </div>
                  </div>
                  <CardTitle className="line-clamp-2">{news.title}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {news.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center text-sm text-gray-500">
                      <User className="h-3 w-3 mr-1" />
                      {news.source}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {news.type === 'video' && (
                      <Button variant="outline" size="sm" asChild className="flex-1">
                        <a href={news.url} target="_blank" rel="noopener noreferrer">
                          <Play className="h-3 w-3 mr-1" />
                          İzle
                        </a>
                      </Button>
                    )}
                    <Button variant="outline" size="sm" asChild className="flex-1">
                      <a href={news.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Detay
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredNews.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                Aradığınız kriterlere uygun haber bulunamadı.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
