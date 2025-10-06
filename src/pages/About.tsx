/**
 * Hakkımda sayfası bileşeni
 */
import React, { useEffect } from 'react'
import { Calendar, MapPin, GraduationCap, Heart, BookOpen, Languages, Award, Star, Download, ExternalLink, Users, Trophy, Presentation } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { personalInfo, education, interests, expertise } from '@/data/realData'
import { publications, awards, conferences, testimonials, universityProfile } from '@/data/academicData'

export default function About() {
  const { t } = useTranslation()
  
  useEffect(() => {
    document.title = 'Hakkımda - Prof. Dr. Yakup Civelek'
  }, [])

  /**
   * Son yayınlar (5 adet)
   */
  const recentPublications = publications.slice(0, 5)

  /**
   * Son ödüller (3 adet)
   */
  const recentAwards = awards.slice(0, 3)

  /**
   * Son konferanslar (3 adet)
   */
  const recentConferences = conferences.slice(0, 3)

  /**
   * Seçilmiş testimonial'lar (3 adet)
   */
  const featuredTestimonials = testimonials.slice(0, 3)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('about.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('about.description')}
          </p>
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <img 
              src="https://pub-cdn.sider.ai/u/U0Y3H2RKLG9/web-coder/686b9457001e0da6c3506793/resource/8c9cfa27-168e-4e57-9eee-0291107de6c3.jpg"
              alt="Yakup Civelek Working"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">{t('about.subtitle')}</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                {t('about.description')}
              </p>
              <p>
                {t('about.storyText')}
              </p>
              <p>
                Projelerimde geleneksel öğretim yöntemlerini modern teknoloji ile birleştirmeyi, 
                öğrencilerime en etkili öğrenme deneyimini sunmayı hedefliyorum. Akademik araştırmalar 
                yürütürken aynı zamanda pratikte de dil öğretiminin geliştirilmesi için çalışıyorum.
              </p>
            </div>
            
            <div className="mt-8 space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-green-600" />
                <span><strong>Doğum Tarihi:</strong> 07 Ekim 1971</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-green-600" />
                <span><strong>Konum:</strong> {personalInfo.location}</span>
              </div>
              <div className="flex items-center space-x-3">
                <GraduationCap className="h-5 w-5 text-green-600" />
                <span><strong>Eğitim:</strong> Doktora - Arap Dili ve Edebiyatı</span>
              </div>
              <div className="flex items-center space-x-3">
                <ExternalLink className="h-5 w-5 text-green-600" />
                <a 
                  href={universityProfile.currentPosition.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  <strong>Üniversite Profili:</strong> HBVÜ Akademik Profil
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* University Profile */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Akademik Pozisyon</h2>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <GraduationCap className="h-5 w-5 mr-2 text-green-600" />
                {universityProfile.currentPosition.title}
              </CardTitle>
              <CardDescription>
                {universityProfile.currentPosition.department} - {universityProfile.currentPosition.faculty}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">İletişim</h4>
                  <p className="text-sm text-gray-600">{universityProfile.currentPosition.email}</p>
                  <p className="text-sm text-gray-600">{universityProfile.currentPosition.officePhone}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Araştırma Alanları</h4>
                  <div className="flex flex-wrap gap-1">
                    {universityProfile.researchInterests.slice(0, 4).map((interest) => (
                      <Badge key={interest} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Publications */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            <BookOpen className="inline h-8 w-8 mr-2 text-green-600" />
            Son Yayınlar
          </h2>
          <div className="space-y-4">
            {recentPublications.map((pub) => (
              <Card key={pub.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{pub.title}</CardTitle>
                  <CardDescription>
                    {pub.authors.join(', ')} • {pub.year}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">
                        {pub.journal || pub.publisher || pub.conference}
                      </p>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{pub.type}</Badge>
                        <Badge variant="outline">{pub.language}</Badge>
                      </div>
                    </div>
                    {pub.downloadUrl && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={pub.downloadUrl} target="_blank" rel="noopener noreferrer">
                          <Download className="h-3 w-3 mr-1" />
                          PDF
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Awards */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            <Trophy className="inline h-8 w-8 mr-2 text-yellow-600" />
            Ödüller ve Başarılar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentAwards.map((award) => (
              <Card key={award.id} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto mb-4 overflow-hidden rounded-full">
                    <img 
                      src={award.image}
                      alt={award.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-lg">{award.title}</CardTitle>
                  <CardDescription>{award.institution} • {award.year}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary" className="mb-2">{award.category}</Badge>
                  <p className="text-sm text-gray-600">{award.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Conference Presentations */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            <Presentation className="inline h-8 w-8 mr-2 text-blue-600" />
            Son Konferans Sunumları
          </h2>
          <div className="space-y-6">
            {recentConferences.map((conf) => (
              <Card key={conf.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{conf.title}</CardTitle>
                  <CardDescription>
                    {conf.conference} • {conf.location} • {new Date(conf.date).toLocaleDateString('tr-TR')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">{conf.abstract}</p>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{conf.type}</Badge>
                        <Badge variant="outline">{conf.language}</Badge>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {conf.slides && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={conf.slides} target="_blank" rel="noopener noreferrer">
                            <Download className="h-3 w-3 mr-1" />
                            Slayt
                          </a>
                        </Button>
                      )}
                      {conf.video && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={conf.video} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3 w-3 mr-1" />
                            Video
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Student Testimonials */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            <Users className="inline h-8 w-8 mr-2 text-purple-600" />
            Öğrenci Görüşleri
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 overflow-hidden rounded-full">
                      <img 
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                      <CardDescription>{testimonial.role}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{testimonial.text}</p>
                  <Badge variant="secondary" className="text-xs">{testimonial.course}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">{t('about.education')}</h2>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <GraduationCap className="h-5 w-5 mr-2 text-green-600" />
                    {edu.degree}
                  </CardTitle>
                  <CardDescription>{edu.school} • {edu.year}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{edu.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Expertise Areas */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">{t('about.expertise')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Languages className="h-5 w-5 mr-2 text-green-600" />
                  {t('about.language')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {expertise.language.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2 text-blue-600" />
                  {t('about.literature')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {expertise.literature.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Languages className="h-5 w-5 mr-2 text-purple-600" />
                  {t('about.translation')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {expertise.translation.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <GraduationCap className="h-5 w-5 mr-2 text-orange-600" />
                  {t('about.teaching')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {expertise.teaching.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-orange-100 text-orange-700 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Interests */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            <Heart className="inline h-8 w-8 mr-2 text-red-500" />
            {t('about.interests')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {interests.map((interest, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <p className="font-medium text-sm">{interest}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-white p-8 rounded-lg shadow-sm">
          <h3 className="text-2xl font-bold mb-4">Birlikte Çalışalım!</h3>
          <p className="text-gray-600 mb-6">
            Arap dili eğitimi, çeviri projeleri veya akademik işbirliği için 
            benimle iletişime geçmekten çekinmeyin.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
              <Link to="/contact">{t('contact.title')}</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/projects">{t('projects.title')}</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
