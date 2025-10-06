/**
 * İletişim sayfası bileşeni
 */
import React, { useState, useEffect } from 'react'
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, Instagram, Facebook } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

/**
 * İletişim bilgileri
 */
const contactInfo = [
  {
    icon: Mail,
    title: 'E-posta',
    value: 'yakup.civelek@email.com',
    link: 'mailto:yakup.civelek@email.com'
  },
  {
    icon: Phone,
    title: 'Telefon',
    value: '+90 555 123 45 67',
    link: 'tel:+905551234567'
  },
  {
    icon: MapPin,
    title: 'Konum',
    value: 'İstanbul, Türkiye',
    link: 'https://maps.google.com'
  }
]

/**
 * Sosyal medya hesapları
 */
const socialLinks = [
  {
    icon: Github,
    name: 'GitHub',
    url: 'https://github.com/yakupcivelek',
    color: 'hover:text-gray-900'
  },
  {
    icon: Linkedin,
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/yakup-civelek-2873a546/',
    color: 'hover:text-blue-600'
  },
  {
    icon: Twitter,
    name: 'Twitter/X',
    url: 'https://x.com/yakupcivelek',
    color: 'hover:text-sky-500'
  },
  {
    icon: Instagram,
    name: 'Instagram',
    url: 'https://www.instagram.com/ycivelek_rizevi/',
    color: 'hover:text-pink-600'
  },
  {
    icon: Facebook,
    name: 'Facebook',
    url: 'https://www.facebook.com/yakup.civelek',
    color: 'hover:text-blue-800'
  }
]

export default function Contact() {
  useEffect(() => {
    document.title = 'İletişim - Prof. Dr. Yakup Civelek'
  }, [])

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  /**
   * Form değişikliklerini handle et
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  /**
   * Form gönderimini handle et
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simüle edilmiş form gönderimi
    await new Promise(resolve => setTimeout(resolve, 2000))

    toast.success('Mesajınız başarıyla gönderildi! En kısa sürede geri dönüş yapacağım.')
    
    // Form'u temizle
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
    
    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            İletişim
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Projeleriniz için benimle iletişime geçin. Size en kısa sürede geri dönüş yapacağım.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-2xl">Mesaj Gönder</CardTitle>
              <CardDescription>
                Proje önerileri, iş birliği teklifleri veya diğer konular için mesaj gönderebilirsiniz.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Ad Soyad</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Adınız ve soyadınız"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">E-posta</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="subject">Konu</Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Mesajınızın konusu"
                  />
                </div>
                
                <div>
                  <Label htmlFor="message">Mesaj</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Detaylı mesajınızı buraya yazabilirsiniz..."
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    'Gönderiliyor...'
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Mesaj Gönder
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl">İletişim Bilgileri</CardTitle>
                <CardDescription>
                  Doğrudan iletişim kurmak için aşağıdaki bilgileri kullanabilirsiniz.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <Icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{item.title}</h3>
                        <a 
                          href={item.link}
                          className="text-gray-600 hover:text-blue-600 transition-colors"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl">Sosyal Medya</CardTitle>
                <CardDescription>
                  Sosyal medya hesaplarımdan da benimle iletişime geçebilirsiniz.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 bg-gray-100 rounded-lg transition-colors ${social.color}`}
                      >
                        <Icon className="h-6 w-6" />
                      </a>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Availability */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl">Çalışma Durumu</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-green-700 font-semibold">Yeni projeler için müsait</span>
                  </div>
                  <p className="text-gray-600">
                    Şu anda yeni projeler için müsaitim. Freelance çalışmalar, 
                    uzun vadeli projeler ve danışmanlık hizmetleri verebiliyorum.
                  </p>
                  <div className="text-sm text-gray-500">
                    <p>Genellikle 24 saat içinde geri dönüş yapıyorum.</p>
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
