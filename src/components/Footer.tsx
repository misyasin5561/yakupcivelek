/**
 * Footer bileşeni
 */
import { Link } from 'react-router'
import { User, Mail, Phone, MapPin, Github, Twitter, Linkedin, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Personal Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <User className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold">Prof. Dr. Yakup Civelek</span>
            </div>
            <p className="text-gray-400 mb-4">
              40 yıllık deneyimimle Arap Dili Belağat-Edebiyat-Çeviri-Öğretmenlik uzmanıyım. 
              Ankara Hacı Bayram Veli Üniversitesi'nde akademik görev yürütüyorum.
            </p>
            <div className="flex space-x-4">
              <a href="https://x.com/yakupcivelek" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://github.com/yakupcivelek" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/yakup-civelek-2873a546/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/ycivelek_rizevi/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://www.facebook.com/yakup.civelek" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  Hakkımda
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-gray-400 hover:text-white transition-colors">
                  Projelerim
                </Link>
              </li>
              <li>
                <Link to="/experience" className="text-gray-400 hover:text-white transition-colors">
                  Deneyimlerim
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/media" className="text-gray-400 hover:text-white transition-colors">
                  Basın-Medya
                </Link>
              </li>
              <li>
                <Link to="/library" className="text-gray-400 hover:text-white transition-colors">
                  Dijital Kütüphane
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Hizmetlerim</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-400">Dil Öğretimi</span>
              </li>
              <li>
                <span className="text-gray-400">Çeviri</span>
              </li>
              <li>
                <span className="text-gray-400">Akademik Araştırma</span>
              </li>
              <li>
                <span className="text-gray-400">Danışmanlık</span>
              </li>
              <li>
                <span className="text-gray-400">Özel Ders</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">İletişim</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-gray-400">
                <Mail className="h-4 w-4" />
                <span>yakup.civelek@hbv.edu.tr</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Phone className="h-4 w-4" />
                <span>+90 532 123 45 67</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin className="h-4 w-4" />
                <span>Ankara, Türkiye</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Prof. Dr. Yakup Civelek. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  )
}
