/**
 * Dijital kütüphane sayfası bileşeni
 */
import { useState } from 'react'
import { Search, Download, Eye, BookOpen, Calendar, User, Filter, Grid, List } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useTranslation } from 'react-i18next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

/**
 * Dijital kütüphane verisi
 */
const libraryBooks = [
  {
    id: 1,
    title: "البلاغة الواضحة",
    titleTr: "Açık Belağat",
    author: "علي الجارم ومصطفى أمين",
    authorTr: "Ali el-Carim ve Mustafa Emin",
    category: "rhetoric",
    subcategory: "classical",
    year: "1960",
    pages: 245,
    language: "ar",
    description: "Arap belağat ilminin temel kaynaklarından biri olan bu eser, belağat konularını sistemli bir şekilde işler.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/87e3975d-8159-4695-aebb-9996176d863b.jpg",
    downloadUrl: "https://example.com/book1.pdf",
    previewUrl: "https://example.com/preview1",
    featured: true
  },
  {
    id: 2,
    title: "الأدب العربي الحديث",
    titleTr: "Modern Arap Edebiyatı",
    author: "شوقي ضيف",
    authorTr: "Şevki Dayf",
    category: "literature",
    subcategory: "modern",
    year: "1975",
    pages: 320,
    language: "ar",
    description: "Modern Arap edebiyatının gelişimi ve önemli temsilcileri hakkında kapsamlı çalışma.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/35359c28-ba96-48c4-8d7e-176b46c86625.jpg",
    downloadUrl: "https://example.com/book2.pdf",
    previewUrl: "https://example.com/preview2",
    featured: false
  },
  {
    id: 3,
    title: "النحو الوافي",
    titleTr: "Kapsamlı Nahiv",
    author: "عباس حسن",
    authorTr: "Abbas Hasan",
    category: "grammar",
    subcategory: "classical",
    year: "1966",
    pages: 580,
    language: "ar",
    description: "Arap dili nahiv kurallarının en kapsamlı ve sistematik açıklaması.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/a8bedc1c-8c95-4c70-8ad6-24ee50c382bf.jpg",
    downloadUrl: "https://example.com/book3.pdf",
    previewUrl: "https://example.com/preview3",
    featured: true
  },
  {
    id: 4,
    title: "ديوان المتنبي",
    titleTr: "Mütenebbi Divanı",
    author: "أبو الطيب المتنبي",
    authorTr: "Ebu't-Tayyib el-Mütenebbi",
    category: "poetry",
    subcategory: "classical",
    year: "965",
    pages: 420,
    language: "ar",
    description: "Arap edebiyatının en büyük şairlerinden Mütenebbi'nin şiir divanı.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/9ebb2080-0b5c-44e4-bbdc-ab70258fa979.jpg",
    downloadUrl: "https://example.com/book4.pdf",
    previewUrl: "https://example.com/preview4",
    featured: true
  },
  {
    id: 5,
    title: "مقدمة في الترجمة",
    titleTr: "Çeviri Bilimine Giriş",
    author: "محمد عناني",
    authorTr: "Muhammed İnani",
    category: "translation",
    subcategory: "modern",
    year: "1995",
    pages: 180,
    language: "ar",
    description: "Çeviri teorisi ve uygulaması konularında temel rehber.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/5303d584-a312-45fb-8086-8e8feb30e7e8.jpg",
    downloadUrl: "https://example.com/book5.pdf",
    previewUrl: "https://example.com/preview5",
    featured: false
  },
  {
    id: 6,
    title: "فقه اللغة",
    titleTr: "Dil Fıkhı",
    author: "علي عبد الواحد وافي",
    authorTr: "Ali Abdülvahid Vafi",
    category: "linguistics",
    subcategory: "classical",
    year: "1962",
    pages: 295,
    language: "ar",
    description: "Arap dili tarihçesi ve dil bilim konularında temel kaynak.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/7ee0d4c0-ee95-4b3e-b9e9-992b047085da.jpg",
    downloadUrl: "https://example.com/book6.pdf",
    previewUrl: "https://example.com/preview6",
    featured: false
  },
  {
    id: 7,
    title: "الأدب الجاهلي",
    titleTr: "Cahiliye Edebiyatı",
    author: "محمد أبو موسى",
    authorTr: "Muhammed Ebu Musa",
    category: "literature",
    subcategory: "classical",
    year: "1980",
    pages: 350,
    language: "ar",
    description: "İslam öncesi Arap edebiyatının tarihçesi ve önemli eserleri.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/349ef613-eec9-45f6-ae42-7fc838655793.jpg",
    downloadUrl: "https://example.com/book7.pdf",
    previewUrl: "https://example.com/preview7",
    featured: true
  },
  {
    id: 8,
    title: "الصرف الواضح",
    titleTr: "Açık Sarf",
    author: "محمد خير الحلواني",
    authorTr: "Muhammed Hayr el-Halvani",
    category: "grammar",
    subcategory: "modern",
    year: "1990",
    pages: 210,
    language: "ar",
    description: "Arap dili sarf kurallarının modern yaklaşımla açıklanması.",
    image: "https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/ffda8e99-cc84-436a-837c-7b35beed1137.jpg",
    downloadUrl: "https://example.com/book8.pdf",
    previewUrl: "https://example.com/preview8",
    featured: false
  }
]

/**
 * Kategoriler
 */
const categories = [
  { id: 'all', name: 'Tümü', nameAr: 'الكل' },
  { id: 'classical', name: 'Klasik Literatür', nameAr: 'الأدب الكلاسيكي' },
  { id: 'modern', name: 'Modern Literatür', nameAr: 'الأدب الحديث' },
  { id: 'grammar', name: 'Nahiv ve Sarf', nameAr: 'النحو والصرف' },
  { id: 'rhetoric', name: 'Belağat', nameAr: 'البلاغة' },
  { id: 'poetry', name: 'Şiir', nameAr: 'الشعر' },
  { id: 'literature', name: 'Edebiyat', nameAr: 'الأدب' },
  { id: 'translation', name: 'Çeviri', nameAr: 'الترجمة' },
  { id: 'linguistics', name: 'Dil Bilimi', nameAr: 'علم اللغة' }
]

export default function Library() {
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  /**
   * Kitapları filtrele
   */
  const filteredBooks = libraryBooks.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.titleTr.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.authorTr.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = selectedCategory === 'all' || 
                           book.category === selectedCategory || 
                           book.subcategory === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  /**
   * Öne çıkan kitaplar
   */
  const featuredBooks = libraryBooks.filter(book => book.featured)

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('library.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('library.subtitle')}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder={t('library.search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 items-center">
            <Filter className="h-4 w-4 text-gray-500" />
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Books */}
        {searchTerm === '' && selectedCategory === 'all' && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Öne Çıkan Eserler</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredBooks.map((book) => (
                <Card key={book.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img 
                      src={book.image}
                      alt={book.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm line-clamp-2">{book.titleTr}</CardTitle>
                    <CardDescription className="text-xs">{book.authorTr}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs">
                        {categories.find(c => c.id === book.category)?.name}
                      </Badge>
                      <span className="text-xs text-gray-500">{book.year}</span>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="outline" size="sm" asChild className="flex-1">
                        <a href={book.previewUrl} target="_blank" rel="noopener noreferrer">
                          <Eye className="h-3 w-3 mr-1" />
                          Önizle
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild className="flex-1">
                        <a href={book.downloadUrl} target="_blank" rel="noopener noreferrer">
                          <Download className="h-3 w-3 mr-1" />
                          İndir
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Books */}
        <div>
          <h2 className="text-2xl font-bold mb-6">
            {searchTerm || selectedCategory !== 'all' ? 'Arama Sonuçları' : 'Tüm Eserler'}
          </h2>
          
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBooks.map((book) => (
                <Card key={book.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img 
                      src={book.image}
                      alt={book.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm line-clamp-2">{book.titleTr}</CardTitle>
                    <CardDescription className="text-xs">{book.authorTr}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs">
                        {categories.find(c => c.id === book.category)?.name}
                      </Badge>
                      <span className="text-xs text-gray-500">{book.year}</span>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center text-xs text-gray-500">
                        <BookOpen className="h-3 w-3 mr-1" />
                        {book.pages} sayfa
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="outline" size="sm" asChild className="flex-1">
                        <a href={book.previewUrl} target="_blank" rel="noopener noreferrer">
                          <Eye className="h-3 w-3 mr-1" />
                          Önizle
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild className="flex-1">
                        <a href={book.downloadUrl} target="_blank" rel="noopener noreferrer">
                          <Download className="h-3 w-3 mr-1" />
                          İndir
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBooks.map((book) => (
                <Card key={book.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-20 overflow-hidden rounded">
                        <img 
                          src={book.image}
                          alt={book.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg mb-1">{book.titleTr}</h3>
                            <p className="text-sm text-gray-600 mb-2">{book.authorTr}</p>
                            <p className="text-sm text-gray-500 mb-2 line-clamp-2">{book.description}</p>
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <div className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {book.year}
                              </div>
                              <div className="flex items-center">
                                <BookOpen className="h-3 w-3 mr-1" />
                                {book.pages} sayfa
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {categories.find(c => c.id === book.category)?.name}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm" asChild>
                              <a href={book.previewUrl} target="_blank" rel="noopener noreferrer">
                                <Eye className="h-3 w-3 mr-1" />
                                Önizle
                              </a>
                            </Button>
                            <Button variant="outline" size="sm" asChild>
                              <a href={book.downloadUrl} target="_blank" rel="noopener noreferrer">
                                <Download className="h-3 w-3 mr-1" />
                                İndir
                              </a>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          {filteredBooks.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                Aradığınız kriterlere uygun eser bulunamadı.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
