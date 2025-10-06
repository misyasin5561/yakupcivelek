/**
 * Blog yazısı detay sayfası
 * - Slug veya id ile yazıyı bulur (URL decode edilir).
 * - Görseli kahraman (hero) olarak öne çıkarır.
 * - İçerik kipleri: Metin, PDF, DOCX (varsa).
 * - Okunabilirlik: açık tema, geniş satır aralığı, mobil uyum.
 */

import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import {
  ArrowLeft,
  Calendar,
  Clock,
  FileDown,
  FileText,
  Share2,
  Tag,
  User,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { blogPosts, type BlogPost as BlogPostType } from '@/data/blog'

/**
 * İçerik gösterim kipleri
 */
type ViewMode = 'text' | 'pdf' | 'docx'

/**
 * Blog yazısı detay bileşeni
 */
export default function BlogPost() {
  const { t } = useTranslation()
  const params = useParams<{ slug: string }>()
  const rawSlug = params.slug ?? ''

  /** Slug normalizasyonu: URL decode + trim */
  const normalizedSlug = useMemo(() => decodeURIComponent(rawSlug).trim(), [rawSlug])

  /** Yazıyı slug veya sayısal id ile bul */
  const post: BlogPostType | undefined = useMemo(() => {
    const bySlug = blogPosts.find((p) => p.slug === normalizedSlug)
    if (bySlug) return bySlug
    if (/^\d+$/.test(normalizedSlug)) {
      const id = Number(normalizedSlug)
      return blogPosts.find((p) => p.id === id)
    }
    return undefined
  }, [normalizedSlug])

  /** UX: sayfa açıldığında en üste kaydır */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [normalizedSlug])

  /** Hangi okuma kipinde olduğumuzu tutar */
  const [mode, setMode] = useState<ViewMode>('text')

  const notFound = !post
  const imageSrc =
    post?.image ||
    'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/1b3bfd8c-b86e-4a68-beeb-004cf7d2a8d6.jpg'

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Geri dön */}
        <div className="mb-6">
          <Button asChild variant="ghost">
            <Link to="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('blog.title')} — Blog&apos;a Dön
            </Link>
          </Button>
        </div>

        {notFound ? (
          <div className="py-16 text-center">
            <h1 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Yazı Bulunamadı
            </h1>
            <p className="mb-8 text-gray-600">
              Aradığınız blog yazısı bulunamadı veya kaldırılmış olabilir.
            </p>
            <Button asChild>
              <Link to="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Blog&apos;a Dön
              </Link>
            </Button>
          </div>
        ) : (
          <article className="mx-auto max-w-4xl">
            {/* Üst bilgi */}
            <div className="mb-6">
              <div className="mb-3 flex flex-wrap items-center gap-4">
                <Badge variant="secondary">{post!.category}</Badge>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="mr-1 h-3 w-3" />
                  {t('blog.readTime', { time: post!.readTime })}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="mr-1 h-3 w-3" />
                  {new Date(post!.date).toLocaleDateString('tr-TR')}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <User className="mr-1 h-3 w-3" />
                  {post!.author}
                </div>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
                {post!.title}
              </h1>
            </div>

            {/* Fotoğrafı öne çıkar */}
            <Card className="mb-8 overflow-hidden">
              <div className="aspect-video bg-gray-100">
                <img src={imageSrc} alt={post!.title} className="h-full w-full object-cover" />
              </div>
              <CardContent className="flex items-center justify-between gap-2 pt-4">
                <p className="line-clamp-2 text-sm text-gray-500">{post!.excerpt}</p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      try {
                        navigator.clipboard?.writeText(window.location.href)
                      } catch {
                        // no-op
                      }
                    }}
                  >
                    <Share2 className="mr-2 h-4 w-4" />
                    Paylaş
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Okuyucu kipleri: içerik / pdf / docx */}
            {(post!.content || post!['pdfUrl' as keyof BlogPostType] || post!['docUrl' as keyof BlogPostType]) && (
              <div className="mb-6 flex flex-wrap gap-2">
                <Button
                  variant={mode === 'text' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setMode('text')}
                  disabled={!post!.content}
                >
                  <FileText className="mr-2 h-4 w-4" /> Metin
                </Button>
                <Button
                  variant={mode === 'pdf' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setMode('pdf')}
                  disabled={!(post as any).pdfUrl}
                >
                  <FileDown className="mr-2 h-4 w-4" /> PDF
                </Button>
                <Button
                  variant={mode === 'docx' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setMode('docx')}
                  disabled={!(post as any).docUrl}
                >
                  <FileDown className="mr-2 h-4 w-4" /> DOCX
                </Button>
              </div>
            )}

            {/* Tam metin / belge alanı */}
            <section className="mb-8 rounded-lg border bg-white p-5 shadow-sm">
              {!post!.content && !(post as any).pdfUrl && !(post as any).docUrl && (
                <p className="text-gray-600">
                  Bu yazı için kayıtlı bir tam metin bulunamadı. Sadece kapak görseli gösterilmektedir.
                </p>
              )}

              {mode === 'text' && post!.content && (
                <div className="prose prose-slate max-w-none whitespace-pre-wrap leading-relaxed">
                  {post!.content}
                </div>
              )}

              {mode === 'pdf' && (post as any).pdfUrl && (
                <div className="aspect-[3/4] overflow-hidden rounded-md border bg-gray-50">
                  <iframe
                    title="PDF Viewer"
                    src={(post as any).pdfUrl as string}
                    className="h-full w-full"
                  />
                </div>
              )}

              {mode === 'docx' && (post as any).docUrl && (
                <div className="aspect-[3/4] overflow-hidden rounded-md border bg-gray-50">
                  <iframe
                    title="DOCX Viewer"
                    src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
                      (post as any).docUrl as string,
                    )}`}
                    className="h-full w-full"
                  />
                </div>
              )}
            </section>

            {/* Etiketler */}
            {post!.tags?.length > 0 && (
              <div className="mb-8 flex flex-wrap gap-2">
                {post!.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="flex items-center gap-1">
                    <Tag className="h-3 w-3" />
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* İlgili Yazılar */}
            <div className="mt-10">
              <h2 className="mb-4 text-2xl font-bold">İlgili Yazılar</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {blogPosts
                  .filter((p) => p.id !== post!.id)
                  .slice(0, 2)
                  .map((rel) => (
                    <Card key={rel.id} className="overflow-hidden transition-shadow hover:shadow-md">
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={
                            rel.image ||
                            'https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/f5d723a1-2589-4666-9bb6-1cd48781f147.jpg'
                          }
                          alt={rel.title}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>
                      <CardContent className="pt-4">
                        <Badge variant="secondary" className="mb-2">
                          {rel.category}
                        </Badge>
                        <h3 className="mb-2 line-clamp-2 font-semibold">{rel.title}</h3>
                        <Button asChild variant="outline" size="sm">
                          <Link to={`/blog/${encodeURIComponent(rel.slug)}`}>Devamını Oku</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </article>
        )}
      </main>

      <Footer />
    </div>
  )
}
