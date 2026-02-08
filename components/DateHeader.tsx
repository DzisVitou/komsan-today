'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

interface DateHeaderProps {
  compact?: boolean
}

export default function DateHeader({ compact = false }: DateHeaderProps) {
  const { language, t } = useLanguage()
  const [formattedDate, setFormattedDate] = useState<string>('')

  useEffect(() => {
    const today = new Date()
    const locale = language === 'kh' ? 'km-KH' : 'en-US'
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }
    setFormattedDate(today.toLocaleDateString(locale, options))
  }, [language])

  return (
    <div className={`text-center ${compact ? 'mb-4' : 'mb-8'}`}>
      <p className={`text-gray-600 mb-1 ${compact ? 'text-xs' : 'text-sm'}`}>
        {formattedDate || t('date.loading')}
      </p>
      <p className={`text-gray-500 ${compact ? 'text-xs' : 'text-sm'}`}>
        {t('location')}
      </p>
    </div>
  )
}
