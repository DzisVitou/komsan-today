'use client'

import { useLanguage } from '@/contexts/LanguageContext'

interface WhatsOpenCardProps {
  compact?: boolean
}

export default function WhatsOpenCard({ compact = false }: WhatsOpenCardProps) {
  const { t } = useLanguage()
  const places = [
    { name: t('open.coffee'), status: t('open.status'), hours: '7:00 AM - 8:00 PM' },
    { name: t('open.grocery'), status: t('open.status'), hours: '6:00 AM - 10:00 PM' },
    { name: t('open.library'), status: t('open.status'), hours: '9:00 AM - 6:00 PM' },
    { name: t('open.gym'), status: t('open.status'), hours: '5:00 AM - 11:00 PM' },
  ]

  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow ${compact ? 'p-4' : 'p-6'}`}>
      <h2 className={`font-semibold text-gray-800 ${compact ? 'text-lg mb-2' : 'text-xl mb-4'}`}>
        {t('open.title')}
      </h2>
      <div className={compact ? 'space-y-2' : 'space-y-3'}>
        {places.map((place, index) => (
          <div key={index} className="border-b border-gray-100 last:border-0 pb-2 last:pb-0">
            <div className="flex justify-between items-start">
              <div>
                <p className={`font-medium text-gray-800 ${compact ? 'text-sm' : ''}`}>
                  {place.name}
                </p>
                <p className={compact ? 'text-xs' : 'text-sm'} style={{ color: '#6b7280' }}>
                  {place.hours}
                </p>
              </div>
              <span className={`px-2 py-1 bg-green-100 text-green-700 font-semibold rounded ${compact ? 'text-xs' : 'text-xs'}`}>
                {place.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
