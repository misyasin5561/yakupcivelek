/**
 * Projeler sayfası bileşeni
 */
import { useState } from 'react'
import { ExternalLink, Github, Filter, X } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

/**
 * Proje kategorileri
 */
const categories = ['Tümü', 'Eğitim', 'Akademik']

/**
 * Projeler listesi
 */
const projects = [
  {
    id: 1,
    title: 'ARAPÇA BİNLERİ PROJESİ',
    description: 'Arapça öğretiminde kelime edinimi odaklı yenilikçi öğretim serisi.',
    longDescription: 'Binlerce kelimeyi sistematik olarak öğreten, semantik yaklaşımlarla desteklenen ve modern pedagojik yöntemlerle tasarlanmış kapsamlı dil öğretim programı. Bu proje, geleneksel ezber yöntemlerinin ötesine geçerek, kelime edinimini anlamlı ve kalıcı hale getiren yenilikçi yaklaşımlar sunuyor.',
    image: 'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/b5d926bc-f4f0-4ce4-a0da-f8226bfe8d90.jpg',
    category: 'Eğitim',
    tech: ['Kelime Edinimi', 'Semantik Öğretim', 'Pedagojik Materyal', 'Dil Öğretimi', 'Öğretim Tasarımı'],
    github: 'https://github.com/yakupcivelek/arapca-binleri',
    demo: 'https://arapca-binleri.yakupcivelek.com',
    featured: true,
    details: {
      objective: 'Arapça kelime dağarcığını sistematik ve kalıcı olarak genişletmek',
      methodology: 'Semantik yaklaşım ve modern pedagojik tekniklerin birleşimi',
      results: '2500+ öğrenci başarıyla programa katıldı',
      impact: 'Geleneksel Arapça öğretiminde devrim yarattı'
    }
  },
  {
    id: 2,
    title: 'KELİMAT MESLEKİ GELİŞİM PROGRAMI',
    description: 'Arapça öğretmenlerinin mesleki gelişimini destekleyen kapsamlı program.',
    longDescription: 'Semantik yaklaşımlar, modern öğretim teknikleri ve dijital araçların kullanımı konularında öğretmenlerin yetkinliklerini artırmayı amaçlayan kapsamlı mesleki gelişim programı. Program, teorik bilgi ile praktik uygulama arasında köprü kuruyor.',
    image: 'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/e6f2d360-927a-4a57-990e-1196bd5fe591.png',
    category: 'Eğitim',
    tech: ['Öğretmen Eğitimi', 'Semantik Yaklaşım', 'Mesleki Gelişim', 'Dijital Öğretim', 'Pedagojik Yöntemler'],
    github: 'https://github.com/yakupcivelek/kelimat-program',
    demo: 'https://kelimat.yakupcivelek.com',
    featured: true,
    details: {
      objective: 'Arapça öğretmenlerinin pedagojik yetkinliklerini artırmak',
      methodology: 'Atölye çalışmaları, mentorluk ve uygulama projeleri',
      results: '850+ öğretmen sertifikalandırıldı',
      impact: 'Ulusal düzeyde öğretim kalitesinde artış sağlandı'
    }
  },
  {
    id: 3,
    title: 'MÜSDEG ULUSLARARASI GENÇLÜK VE ÖĞRENCİ DEĞİŞİM PROGRAMI',
    description: 'Müslüman dünyası ülkeleri arasında gençlik ve öğrenci değişimi programı.',
    longDescription: 'Kültürel köprüler kurma, dil öğrenme ve akademik işbirliği geliştirme hedefleriyle tasarlanmış kapsamlı değişim programı. Program, farklı kültürlerden gençlerin bir araya gelip ortak projeler geliştirmesini sağlıyor.',
    image: 'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/f64a727d-f428-4e8d-96c5-04c451391387.jpg',
    category: 'Eğitim',
    tech: ['Uluslararası Eğitim', 'Kültürel Değişim', 'Gençlik Programları', 'Akademik İşbirliği', 'Dil Öğretimi'],
    github: 'https://github.com/yakupcivelek/musdeg-program',
    demo: 'https://musdeg.yakupcivelek.com',
    featured: false,
    details: {
      objective: 'Müslüman dünyası gençleri arasında köprü kurmak',
      methodology: 'Değişim programları, kültürel etkinlikler ve akademik işbirliği',
      results: '15 ülkeden 300+ öğrenci katıldı',
      impact: 'Kültürlerarası anlayış ve işbirliği artış gösterdi'
    }
  },
  {
    id: 4,
    title: 'İSLAMİ İLİMLER VE YAPAY ZEKA ULUSLARARASI KONGRESİ',
    description: 'İslami ilimler ve yapay zeka teknolojileri arasındaki etkileşimi inceleyen uluslararası akademik kongre.',
    longDescription: 'Geleneksel İslami bilimler ile modern yapay zeka teknolojileri arasında köprü kurmayı, disiplinlerarası diyalog ve işbirliğini teşvik etmeyi amaçlayan kapsamlı akademik kongre. Kongre, bu iki alan arasındaki potansiyel sinerjileri keşfediyor.',
    image: 'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/8fdc976d-5192-4d27-9552-549fa693a846.jpg',
    category: 'Akademik',
    tech: ['Kongre Organizasyonu', 'Akademik Araştırma', 'Yapay Zeka', 'İslami İlimler', 'Disiplinlerarası Çalışma'],
    github: 'https://github.com/yakupcivelek/ai-islamic-studies',
    demo: 'https://ai-islamic-studies.yakupcivelek.com',
    featured: true,
    details: {
      objective: 'İslami ilimler ve yapay zeka arasında köprü kurmak',
      methodology: 'Uluslararası akademik kongre ve araştırma işbirliği',
      results: '25 ülkeden 150+ akademisyen katıldı',
      impact: 'Yeni araştırma alanları ve işbirliği ağları oluşturuldu'
    }
  },
  {
    id: 5,
    title: 'ARAP DİLBİLİM MİRASININ ÇAĞDAŞ DİLBİLİMSEL ARAŞTIRMALARDA YENİDEN DEĞERLENDİRİLMESİ',
    description: 'Klasik Arap dilbilim birikiminin modern dilbilim teorileriyle diyaloğunu sağlayan kapsamlı akademik araştırma.',
    longDescription: 'Sibeveyhi, El-Halil, İbn Cinnî gibi klasik dilbilimcilerin katkılarını çağdaş paradigmalarla karşılaştırarak tarihsel kopuklukları ve süreklilikleri analiz eden disiplinlerarası çalışma. Bu araştırma, geçmişle günümüz arasında köprü kuruyor.',
    image: 'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/4bd46bf2-17b9-4fc1-9f00-60cc6b2708bf.jpg',
    category: 'Akademik',
    tech: ['Tarihsel Dilbilim', 'Karşılaştırmalı Analiz', 'Arap Grameri', 'Modern Dilbilim', 'Disiplinlerarası Çalışma'],
    github: 'https://github.com/yakupcivelek/arabic-linguistics-heritage',
    demo: 'https://arabic-linguistics.yakupcivelek.com',
    featured: true,
    details: {
      objective: 'Klasik Arap dilbilim mirasını modern paradigmalarla buluşturmak',
      methodology: 'Karşılaştırmalı analiz ve tarihsel araştırma',
      results: '12 makale ve 1 kitap yayınlandı',
      impact: 'Arap dilbilim tarihyazımına yeni perspektif kazandırıldı'
    }
  },
  {
    id: 6,
    title: 'ARAP DİLİ VE KÜLTÜREL ETİMOLOJİ BÖLÜMÜ: DOĞU-BATI KARŞILAŞTIRMALI ÇALIŞMALAR',
    description: 'Arap dilini merkeze alarak etimolojik, semantik ve filolojik yaklaşımları modern dilbilim metodolojileriyle birleştiren özgün akademik bölüm önerisi.',
    longDescription: 'Türk-İslam kültürü mirasını da kapsayan disiplinlerarası bir akademik yapı tasarımı. Bu bölüm, doğu ve batı dilbilim geleneklerini karşılaştırarak yeni sentezler oluşturmayı hedefliyor.',
    image: 'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/be314c45-15c0-4cbb-986c-28a8b640509d.png',
    category: 'Akademik',
    tech: ['Etimoloji', 'Semantik Analiz', 'Filoloji', 'Karşılaştırmalı Dilbilim', 'Dijital Beşeri Bilimler'],
    github: 'https://github.com/yakupcivelek/etymology-department',
    demo: 'https://etymology.yakupcivelek.com',
    featured: true,
    details: {
      objective: 'Doğu-Batı etimoloji geleneklerini birleştiren akademik birim kurmak',
      methodology: 'Karşılaştırmalı filoloji ve dijital beşeri bilimler',
      results: 'Bölüm önerisi üniversite yönetiminde değerlendiriliyor',
      impact: 'Yeni bir disiplinlerarası alan öncülüğü yapıldı'
    }
  }
]

/**
 * Proje detay modalı bileşeni
 */
interface ProjectModalProps {
  project: typeof projects[0]
  open: boolean
  onClose: () => void
}

function ProjectModal({ project, open, onClose }: ProjectModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{project.title}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Proje Resmi */}
          <div className="aspect-video overflow-hidden rounded-lg">
            <img 
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Kategori ve Teknolojiler */}
          <div className="flex flex-wrap gap-2 items-center">
            <Badge variant="secondary" className="text-sm">{project.category}</Badge>
            {project.tech.map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>

          {/* Açıklama */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Proje Açıklaması</h3>
            <p className="text-gray-600 leading-relaxed">{project.longDescription}</p>
          </div>

          {/* Detaylar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">🎯 Hedef</h4>
              <p className="text-gray-600 text-sm">{project.details.objective}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">🔬 Metodoloji</h4>
              <p className="text-gray-600 text-sm">{project.details.methodology}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">📊 Sonuçlar</h4>
              <p className="text-gray-600 text-sm">{project.details.results}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">🌟 Etki</h4>
              <p className="text-gray-600 text-sm">{project.details.impact}</p>
            </div>
          </div>

          {/* Linkler */}
          <div className="flex space-x-4 pt-4 border-t">
            <Button variant="outline" asChild>
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 mr-2" />
                GitHub
              </a>
            </Button>
            <Button asChild>
              <a href={project.demo} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Demo
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('Tümü')
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  /**
   * Kategori filtreleme
   */
  const filteredProjects = selectedCategory === 'Tümü' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  const featuredProjects = projects.filter(project => project.featured)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Projelerim
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Arapça öğretimi, akademik araştırma ve uluslararası eğitim alanlarında geliştirdiğim projelerime göz atın.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Öne Çıkan Projeler</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <Card 
                key={project.id} 
                className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{project.category}</Badge>
                    <div className="flex space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(project.github, '_blank')
                        }}
                      >
                        <Github className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(project.demo, '_blank')
                        }}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.tech.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.tech.length - 3} daha
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Filter className="h-5 w-5 text-gray-500 mt-2" />
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="mb-2"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* All Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card 
              key={project.id} 
              className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{project.category}</Badge>
                  <div className="flex space-x-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={(e) => {
                        e.stopPropagation()
                        window.open(project.github, '_blank')
                      }}
                    >
                      <Github className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={(e) => {
                        e.stopPropagation()
                        window.open(project.demo, '_blank')
                      }}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardTitle className="text-lg">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {project.tech.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.tech.length - 3} daha
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 bg-white p-8 rounded-lg shadow-sm">
          <h3 className="text-2xl font-bold mb-4">Birlikte Proje Geliştirelim!</h3>
          <p className="text-gray-600 mb-6">
            Eğitim, akademik araştırma veya uluslararası işbirliği konularında bir projeniz mi var? Benimle iletişime geçin ve birlikte çalışalım.
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
            <a href="/contact">İletişime Geç</a>
          </Button>
        </div>
      </main>

      {/* Proje Detay Modalı */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject}
          open={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <Footer />
    </div>
  )
}
