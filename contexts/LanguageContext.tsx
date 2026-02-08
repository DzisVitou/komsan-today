'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

type Language = 'en' | 'kh'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Page
    'app.title': 'Komsan Today',
    'date.loading': 'Loading...',
    'location': 'Cambodia 🇰🇭',
    
    // Weather Card
    'weather.title': "Today's Weather",
    'weather.condition': 'Sunny',
    'weather.description': 'Perfect weather for outdoor activities!',
    
    // Holiday Card
    'holiday.title': 'Today is...',
    'holiday.sunday': 'Sunday',
    'holiday.saturday': 'Saturday',
    'holiday.weekend': "It's a weekend holiday. Time to relax!",
    'holiday.normal': 'A Normal Day',
    'holiday.weekday': 'Regular weekday. Keep up the good work!',
    
    // Go Out Card
    'goout.title': 'Should I go out today?',
    'goout.thinking': 'Thinking...',
    'goout.note': '(Random fun answer)',
    'goout.answer1': 'Yes! The weather is perfect for a walk.',
    'goout.answer2': 'Absolutely! Fresh air will do you good.',
    'goout.answer3': 'Maybe later - it\'s a bit warm right now.',
    'goout.answer4': 'Definitely! Great day to explore the neighborhood.',
    
    // What's Open Card
    'open.title': "What's Open Today",
    'open.status': 'Open',
    'open.coffee': 'Coffee Shop',
    'open.grocery': 'Grocery Store',
    'open.library': 'Library',
    'open.gym': 'Gym',
    
    // Share
    'share.button': 'Share Today',
    'share.exit': 'Exit Share Mode',
    
    // Footer
    'footer.text': 'Updated today · Come back tomorrow 🌅',
  },
  kh: {
    // Page
    'app.title': 'កំសាន្តថ្ងៃនេះ',
    'date.loading': 'កំពុងផ្ទុក...',
    'location': 'កម្ពុជា 🇰🇭',
    
    // Weather Card
    'weather.title': 'អាកាសធាតុថ្ងៃនេះ',
    'weather.condition': 'មានពន្លឺថ្ងៃ',
    'weather.description': 'អាកាសធាតុល្អសម្រាប់ការធ្វើសកម្មភាពក្រៅ!',
    
    // Holiday Card
    'holiday.title': 'ថ្ងៃនេះគឺ...',
    'holiday.sunday': 'ថ្ងៃអាទិត្យ',
    'holiday.saturday': 'ថ្ងៃសៅរ៍',
    'holiday.weekend': 'ជាថ្ងៃឈប់សម្រាក។ ពេលវេលាសម្រាក!',
    'holiday.normal': 'ថ្ងៃធម្មតា',
    'holiday.weekday': 'ថ្ងៃធ្វើការធម្មតា។ បន្តធ្វើការល្អ!',
    
    // Go Out Card
    'goout.title': 'តើខ្ញុំគួរចេញទៅក្រៅថ្ងៃនេះទេ?',
    'goout.thinking': 'កំពុងគិត...',
    'goout.note': '(ចម្លើយចៃដន្យ)',
    'goout.answer1': 'បាទ! អាកាសធាតុល្អសម្រាប់ការដើរក្រៅ។',
    'goout.answer2': 'ពិតណាស់! ខ្យល់ស្រស់នឹងល្អសម្រាប់អ្នក។',
    'goout.answer3': 'ប្រហែលជានៅពេលក្រោយ - ឥឡូវក្តៅបន្តិច។',
    'goout.answer4': 'ពិតណាស់! ថ្ងៃល្អសម្រាប់ការរុករកតំបន់សង្កាត់។',
    
    // What's Open Card
    'open.title': 'អ្វីដែលបើកថ្ងៃនេះ',
    'open.status': 'បើក',
    'open.coffee': 'ហាងកាហ្វេ',
    'open.grocery': 'ហាងលក់អាហារ',
    'open.library': 'បណ្ណាល័យ',
    'open.gym': 'កន្លែងលំហាត់ប្រាណ',
    
    // Share
    'share.button': 'ចែករំលែកថ្ងៃនេះ',
    'share.exit': 'ចេញពីរបៀបចែករំលែក',
    
    // Footer
    'footer.text': 'បានធ្វើបច្ចុប្បន្នភាពថ្ងៃនេះ · ត្រឡប់មកវិញនៅថ្ងៃស្អែក 🌅',
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
