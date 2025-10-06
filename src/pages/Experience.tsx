/**
 * Deneyimler sayfası bileşeni
 */
import { Calendar, MapPin, Award, Star } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

/**
 * İş deneyimleri
 */
const experiences = [
  {
    title: 'Senior Full Stack Developer',
    company: 'TechCorp A.Ş.',
    period: 'Ocak 2022 - Devam Ediyor',
    location: 'İstanbul, Türkiye',
    description: 'E-ticaret platformu geliştirme ve yönetimi. Mikroservis mimarisi, CI/CD süreçleri ve takım liderliği.',
    responsibilities: [
      'React ve Node.js ile e-ticaret platformu geliştirme',
      'Mikroservis mimarisi tasarlama ve implementation',
      'Junior developer\'ları mentorluğu',
      'CI/CD pipeline\'lar kurma ve optimize etme'
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Docker', 'AWS', 'TypeScript']
  },
  {
    title: 'Frontend Developer',
    company: 'WebStudio Ltd.',
    period: 'Mart 2020 - Aralık 2021',
    location: 'İstanbul, Türkiye',
    description: 'Çeşitli sektörlerden müşteriler için web siteleri ve web uygulamaları geliştirme.',
    responsibilities: [
      'Responsive web siteleri geliştirme',
      'UI/UX tasarım implementasyonu',
      'Müşteri ile direkt iletişim ve requirement analizi',
      'SEO optimizasyonu ve performans iyileştirmeleri'
    ],
    tech: ['Vue.js', 'HTML5', 'CSS3', 'JavaScript', 'SCSS', 'Webpack']
  },
  {
    title: 'Junior Web Developer',
    company: 'StartupTech',
    period: 'Haziran 2019 - Şubat 2020',
    location: 'İstanbul, Türkiye',
    description: 'Startup ortamında web geliştirme ve mobil uygulama projelerine katkı.',
    responsibilities: [
      'Web sitesi frontend geliştirme',
      'API entegrasyonları',
      'Bug fixing ve code review',
      'Agile metodolojisi ile takım çalışması'
    ],
    tech: ['React', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap']
  }
]

/**
 * Sertifikalar
 */
const certifications = [
  {
    name: 'AWS Certified Developer',
    issuer: 'Amazon Web Services',
    date: '2023',
    credentialId: 'AWS-123456'
  },
  {
    name: 'Google UX Design Certificate',
    issuer: 'Google',
    date: '2022',
    credentialId: 'GUX-789012'
  },
  {
    name: 'React Advanced Patterns',
    issuer: 'Udemy',
    date: '2022',
    credentialId: 'UC-345678'
  },
  {
    name: 'Node.js Certification',
    issuer: 'Node.js Foundation',
    date: '2021',
    credentialId: 'NJS-901234'
  }
]

/**
 * Teknik yetenekler
 */
const technicalSkills = [
  { category: 'Frontend', skills: ['React', 'Vue.js', 'Angular', 'TypeScript', 'HTML5', 'CSS3', 'SCSS'] },
  { category: 'Backend', skills: ['Node.js', 'Python', 'PHP', 'Laravel', 'Express.js'] },
  { category: 'Database', skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'] },
  { category: 'Mobile', skills: ['React Native', 'Flutter', 'Ionic'] },
  { category: 'DevOps', skills: ['Docker', 'AWS', 'CI/CD', 'Nginx', 'Linux'] },
  { category: 'Tools', skills: ['Git', 'Webpack', 'Figma', 'Postman', 'Jira'] }
]

export default function Experience() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Deneyimlerim
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Profesyonel kariyerim boyunca edindiğim deneyimler, sertifikalar ve teknik yetenekler.
          </p>
        </div>

        {/* Work Experience */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">İş Deneyimlerim</h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <CardTitle className="text-xl">{exp.title}</CardTitle>
                      <CardDescription className="text-lg font-medium text-blue-600">
                        {exp.company}
                      </CardDescription>
                    </div>
                    <div className="mt-2 md:mt-0 text-sm text-gray-500">
                      <div className="flex items-center mb-1">
                        <Calendar className="h-4 w-4 mr-1" />
                        {exp.period}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {exp.location}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">{exp.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Sorumluluklar:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {exp.responsibilities.map((responsibility, i) => (
                        <li key={i}>{responsibility}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Teknolojiler:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Technical Skills */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Teknik Yetenekler</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technicalSkills.map((category) => (
              <Card key={category.category} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Star className="h-5 w-5 mr-2 text-yellow-500" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Sertifikalar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2 text-blue-600" />
                    {cert.name}
                  </CardTitle>
                  <CardDescription>{cert.issuer}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Tarih: {cert.date}</span>
                    <Badge variant="outline">{cert.credentialId}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Download CV */}
        <div className="text-center bg-white p-8 rounded-lg shadow-sm">
          <h3 className="text-2xl font-bold mb-4">Detaylı CV</h3>
          <p className="text-gray-600 mb-6">
            Daha detaylı bilgi almak için CV'mi indirebilirsiniz.
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            CV İndir (PDF)
          </button>
        </div>
      </main>

      <Footer />
    </div>
  )
}
