'use client'

import { useState } from 'react'
import WeatherCard from '@/components/WeatherCard'
import HolidayCard from '@/components/HolidayCard'
import GoOutCard from '@/components/GoOutCard'
import WhatsOpenCard from '@/components/WhatsOpenCard'
import DateHeader from '@/components/DateHeader'
import LanguageToggle from '@/components/LanguageToggle'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Home() {
  const { t } = useLanguage()
  const [isShareMode, setIsShareMode] = useState(false)

  return (
    <main className={`container mx-auto px-4 max-w-4xl ${isShareMode ? 'py-4' : 'py-8'}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1"></div>
        <h1 className={`font-bold text-gray-900 text-center flex-1 ${isShareMode ? 'text-2xl' : 'text-3xl'}`}>
          {t('app.title')}
        </h1>
        <div className="flex-1 flex justify-end gap-2">
          {!isShareMode && <LanguageToggle />}
          <button
            onClick={() => setIsShareMode(!isShareMode)}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${
              isShareMode
                ? 'bg-gray-600 text-white hover:bg-gray-700'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isShareMode ? t('share.exit') : t('share.button')}
          </button>
        </div>
      </div>
      <DateHeader compact={isShareMode} />
      
      <div className={`grid grid-cols-1 md:grid-cols-2 ${isShareMode ? 'gap-4' : 'gap-6'}`}>
        <WeatherCard compact={isShareMode} />
        <HolidayCard compact={isShareMode} />
        <GoOutCard compact={isShareMode} />
        <WhatsOpenCard compact={isShareMode} />
      </div>
      
      <footer className="mt-8 mb-4 text-center">
        <p className="text-xs text-gray-400">
          {t('footer.text')}
        </p>
      </footer>
    </main>
  )
}
