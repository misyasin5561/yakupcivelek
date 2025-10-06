/**
 * Ana sayfa bileşeni - Yakup Civelek'in kişisel web sayfası
 */
import React, { useEffect } from 'react'
import { Link } from 'react-router'
import { BookOpen, GraduationCap, Languages, Award, Download, ExternalLink } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useTranslation } from 'react-i18next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { personalInfo, skills, projects, stats } from '@/data/realData'

export default function Home() {
  const { t } = useTranslation()
  
  useEffect(() => {
    document.title = 'Prof. Dr. Yakup Civelek - Akademik Web Sitesi'
  }, [])

  /**
   * Öne çıkan projeler
   */
  const featuredProjects = projects.filter(project => project.featured)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <img 
              src={personalInfo.avatar}
              alt={personalInfo.name}
              className="w-32 h-32 rounded-full mx-auto mb-6 object-cover shadow-lg"
            />
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              {t('home.title')}
            </h1>
            <p className="text-xl md:text-2xl text-green-600 mb-6 font-medium">
              {t('home.subtitle')}
            </p>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
              {t('home.description')}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                <Link to="/projects">{t('home.viewProjects')}</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">{t('home.contactMe')}</Link>
              </Button>
              <Button variant="outline" size="lg">
                <Download className="h-4 w-4 mr-2" />
                {t('home.downloadCV')}
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <BookOpen className="h-8 w-8 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-2xl font-bold">{stats.completedProjects}+</CardTitle>
              <CardDescription>{t('home.completedProjects')}</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <GraduationCap className="h-8 w-8 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-2xl font-bold">{stats.happyClients}+</CardTitle>
              <CardDescription>{t('home.happyClients')}</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Languages className="h-8 w-8 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-2xl font-bold">{stats.yearsExperience}+</CardTitle>
              <CardDescription>{t('home.yearsExperience')}</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Award className="h-8 w-8 mx-auto text-orange-600 mb-2" />
              <CardTitle className="text-2xl font-bold">{stats.certificates}+</CardTitle>
              <CardDescription>{t('home.certificates')}</CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Skills Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">{t('home.mySkills')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.slice(0, 6).map((skill) => (
              <div key={skill.name} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-sm text-gray-600">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${skill.color} transition-all duration-1000`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">{t('home.featuredProjects')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {project.title}
                    <ExternalLink className="h-4 w-4 text-gray-400" />
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span 
                        key={tech}
                        className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        İncele
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        Detay
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link to="/projects">{t('home.viewAllProjects')}</Link>
            </Button>
          </div>
        </div>

        {/* Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <GraduationCap className="h-12 w-12 mx-auto text-green-600 mb-4" />
              <CardTitle>{t('home.languageTeaching')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                {t('home.languageTeachingDesc')}
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Languages className="h-12 w-12 mx-auto text-blue-600 mb-4" />
              <CardTitle>{t('home.translation')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                {t('home.translationDesc')}
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <BookOpen className="h-12 w-12 mx-auto text-purple-600 mb-4" />
              <CardTitle>{t('home.academicResearch')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                {t('home.academicResearchDesc')}
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
