'use client'

import { useLanguage } from '@/contexts/LanguageContext'

interface HolidayCardProps {
  compact?: boolean
}

export default function HolidayCard({ compact = false }: HolidayCardProps) {
  const { t } = useLanguage()
  const today = new Date()
  const isHoliday = today.getDay() === 0 || today.getDay() === 6 // Weekend
  const holidayName = isHoliday 
    ? today.getDay() === 0 ? t('holiday.sunday') : t('holiday.saturday')
    : null

  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow ${compact ? 'p-4' : 'p-6'}`}>
      <h2 className={`font-semibold text-gray-800 ${compact ? 'text-lg mb-2' : 'text-xl mb-4'}`}>
        {t('holiday.title')}
      </h2>
      <div className={compact ? 'space-y-1' : 'space-y-2'}>
        {isHoliday ? (
          <>
            <p className={compact ? 'text-xl' : 'text-2xl'} style={{ fontWeight: 'bold', color: '#9333ea' }}>
              {holidayName}!
            </p>
            <p className={compact ? 'text-xs' : 'text-sm'} style={{ color: '#4b5563' }}>
              {t('holiday.weekend')}
            </p>
          </>
        ) : (
          <>
            <p className={compact ? 'text-xl' : 'text-2xl'} style={{ fontWeight: 'bold', color: '#374151' }}>
              {t('holiday.normal')}
            </p>
            <p className={compact ? 'text-xs' : 'text-sm'} style={{ color: '#4b5563' }}>
              {t('holiday.weekday')}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
