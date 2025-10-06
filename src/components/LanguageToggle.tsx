/**
 * Dil değiştirme bileşeni - Türkçe/İngilizce/Arapça geçiş
 */
import { Button } from '@/components/ui/button'
import { useTranslation } from 'react-i18next'
import { Languages, ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function LanguageToggle() {
  const { i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  /**
   * Dil değiştirme fonksiyonu
   */
  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang)
    setIsOpen(false)
  }

  /**
   * Dil kodları ve görünen isimler
   */
  const languages = [
    { code: 'tr', name: 'TR', fullName: 'Türkçe' },
    { code: 'en', name: 'EN', fullName: 'English' },
    { code: 'ar', name: 'AR', fullName: 'العربية' }
  ]

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0]

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2"
      >
        <Languages className="h-4 w-4" />
        <span className="text-sm font-medium">{currentLanguage.name}</span>
        <ChevronDown className="h-3 w-3" />
      </Button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-1 bg-white border rounded-md shadow-lg z-50 min-w-[120px]">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`w-full px-3 py-2 text-left text-sm hover:bg-gray-100 flex items-center justify-between ${
                i18n.language === lang.code ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
              }`}
            >
              <span>{lang.fullName}</span>
              <span className="text-xs font-medium">{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
