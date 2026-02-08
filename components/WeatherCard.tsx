'use client'

import { useLanguage } from '@/contexts/LanguageContext'

interface WeatherCardProps {
  compact?: boolean
}

export default function WeatherCard({ compact = false }: WeatherCardProps) {
  const { t } = useLanguage()
  const weather = {
    condition: t('weather.condition'),
    temperature: 28,
    description: t('weather.description'),
  }

  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow ${compact ? 'p-4' : 'p-6'}`}>
      <h2 className={`font-semibold text-gray-800 ${compact ? 'text-lg mb-2' : 'text-xl mb-4'}`}>
        {t('weather.title')}
      </h2>
      <div className={compact ? 'space-y-1' : 'space-y-2'}>
        <p className={compact ? 'text-2xl' : 'text-3xl'} style={{ fontWeight: 'bold', color: '#2563eb' }}>
          {weather.temperature}°C
        </p>
        <p className={compact ? 'text-base' : 'text-lg'} style={{ color: '#374151' }}>
          {weather.condition}
        </p>
        <p className={compact ? 'text-xs' : 'text-sm'} style={{ color: '#4b5563' }}>
          {weather.description}
        </p>
      </div>
    </div>
  )
}
