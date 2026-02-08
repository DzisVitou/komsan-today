'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

interface GoOutCardProps {
  compact?: boolean
}

export default function GoOutCard({ compact = false }: GoOutCardProps) {
  const { t } = useLanguage()
  const [randomAnswer, setRandomAnswer] = useState<string | null>(null)

  useEffect(() => {
    // Generate random answer only on client side
    const newAnswers = [
      t('goout.answer1'),
      t('goout.answer2'),
      t('goout.answer3'),
      t('goout.answer4'),
    ]
    setRandomAnswer(newAnswers[Math.floor(Math.random() * newAnswers.length)])
  }, [t])

  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow ${compact ? 'p-4' : 'p-6'}`}>
      <h2 className={`font-semibold text-gray-800 ${compact ? 'text-lg mb-2' : 'text-xl mb-4'}`}>
        {t('goout.title')}
      </h2>
      <div className={compact ? 'space-y-1' : 'space-y-2'}>
        <p className={compact ? 'text-base' : 'text-lg'} style={{ color: '#16a34a', fontWeight: '500' }}>
          {randomAnswer || t('goout.thinking')}
        </p>
        <p className={compact ? 'text-xs' : 'text-sm'} style={{ color: '#6b7280', fontStyle: 'italic' }}>
          {t('goout.note')}
        </p>
      </div>
    </div>
  )
}
