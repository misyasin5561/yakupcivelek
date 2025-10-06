/**
 * Blog verileri ve tipleri
 * - Tekil veri kaynağı: Blog ve BlogPost sayfaları buradan okur.
 * - İçerik (content) opsiyonel; detay sayfasında öncelik görselde.
 */

export interface BlogPost {
  /** Tekil kimlik */
  id: number
  /** URL uyumlu benzersiz slug */
  slug: string
  /** Başlık */
  title: string
  /** Kısa özet */
  excerpt: string
  /** Yazar adı */
  author: string
  /** ISO tarih (YYYY-MM-DD) */
  date: string
  /** Okuma süresi (dk) */
  readTime: number
  /** Kategori adı */
  category: string
  /** Etiketler */
  tags: string[]
  /** Kapak görseli (varsa) */
  image?: string
  /** Öne çıkan yazı işareti */
  featured: boolean
  /** Opsiyonel HTML içerik (gerektiğinde) */
  content?: string
}

/**
 * Not:
 * - İçerikler sadeleştirilmiştir; detayda görsel önceliklidir.
 * - Zirve bildirgesi yazısının görseli, kullanıcı tarafından yüklenen foto ile güncellendi.
 */
export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'react-18-yeni-ozellikler',
    title: 'React 18 ile Gelen Yeni Özellikler',
    excerpt:
      'React 18 ile gelen Concurrent Features, Suspense ve Server Components hakkında kısa bir bakış.',
    author: 'Yakup Civelek',
    date: '2024-01-15',
    readTime: 8,
    category: 'React',
    tags: ['React', 'JavaScript', 'Frontend'],
    image:
      'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/0086d1ff-5706-4424-ac79-5703831b5425.jpg',
    featured: true,
  },
  {
    id: 2,
    slug: 'typescript-ile-daha-guvenli-kod',
    title: 'TypeScript ile Daha Güvenli Kod Yazmak',
    excerpt:
      'TypeScript kullanarak JavaScript projelerinizi nasıl daha güvenli hale getirebilirsiniz?',
    author: 'Yakup Civelek',
    date: '2024-01-10',
    readTime: 6,
    category: 'TypeScript',
    tags: ['TypeScript', 'JavaScript', 'Development'],
    image:
      'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/57ee28d1-f009-4a7f-bc58-1dd77ca8cdef.jpg',
    featured: false,
  },
  {
    id: 3,
    slug: 'next-js-13-app-router',
    title: 'Next.js 13 App Router ile Modern Web Geliştirme',
    excerpt:
      'Next.js 13 ile gelen App Router özelliği ve server components üzerine kısa notlar.',
    author: 'Yakup Civelek',
    date: '2024-01-05',
    readTime: 10,
    category: 'Next.js',
    tags: ['Next.js', 'React', 'SSR'],
    image:
      'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/2680215f-cc04-428e-a35c-ce690f3fe22d.jpg',
    featured: true,
  },
  {
    id: 4,
    slug: 'css-grid-flexbox-karsilastirma',
    title: 'CSS Grid vs Flexbox: Hangisini Ne Zaman Kullanmalı?',
    excerpt:
      'CSS Grid ile Flexbox arasındaki farklar ve hangi durumda hangisini tercih etmelisiniz?',
    author: 'Yakup Civelek',
    date: '2024-01-01',
    readTime: 5,
    category: 'CSS',
    tags: ['CSS', 'Grid', 'Flexbox', 'Layout'],
    image:
      'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/51dd2efc-4296-49fa-9679-65e17ddc56a1.jpg',
    featured: false,
  },
  {
    id: 5,
    slug: 'node-js-performance-optimizasyon',
    title: 'Node.js Performance Optimizasyon Teknikleri',
    excerpt:
      'Node.js uygulamalarında performansı artırmak için pratik teknikler.',
    author: 'Yakup Civelek',
    date: '2023-12-28',
    readTime: 12,
    category: 'Node.js',
    tags: ['Node.js', 'Performance', 'Backend'],
    image:
      'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/a7e9b7f2-15cc-4603-a49f-06dd0bb5f9e5.jpg',
    featured: false,
  },
  {
    id: 6,
    slug: 'react-native-mobil-uygulama',
    title: 'React Native ile Cross-Platform Mobil Uygulama',
    excerpt:
      'React Native ile iOS ve Android için aynı kod tabanından uygulama geliştirme.',
    author: 'Yakup Civelek',
    date: '2023-12-20',
    readTime: 15,
    category: 'React Native',
    tags: ['React Native', 'Mobile', 'Cross-platform'],
    image:
      'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/a65f06be-44c6-452d-9fa0-a6c999c5f354.jpg',
    featured: true,
  },
  {
    id: 7,
    slug: 'katar-doha-islam-isbirligi-arap-birligi-zirve-sonuc-bildirgesi',
    title:
      'Katar-Doha İslam İşbirliği ve Arap Birliği Zirve Sonuç Bildirgesi',
    excerpt:
      "15 Eylül 2025'te Doha'da düzenlenen tarihi zirvenin sonuç bildirgesi ve bölgesel barış için kritik kararlar.",
    author: 'Prof. Dr. Yakup Civelek',
    date: '2024-09-16',
    readTime: 12,
    category: 'Politika',
    tags: ['Katar', 'İslam İşbirliği', 'Arap Birliği', 'Diplomasi', 'Orta Doğu'],
    // Kullanıcının gönderdiği resmi kullan
    image:
      'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/65d4402d-4021-4919-8c9c-f85603b745cf.jpg',
    featured: true,
  },
]
