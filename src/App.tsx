import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { copy, type Lang } from './i18n'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import MatchCentre from './components/MatchCentre'
import Standings from './components/Standings'
import Team from './components/Team'
import Heritage from './components/Heritage'
import Supporters from './components/Supporters'
import News from './components/News'
import Stories from './components/Stories'
import Partners from './components/Partners'
import Footer from './components/Footer'

// قراءة اللغة المحفوظة بأمان؛ العربية افتراضياً
const initial = (): Lang => { try { return localStorage.getItem('lang') === 'en' ? 'en' : 'ar' } catch { return 'ar' } }

export default function App() {
  const [lang, setLang] = useState<Lang>(initial)
  const t = copy[lang]
  // تحديث lang و dir على عنصر html حتى ينقلب التخطيط كله بالخصائص المنطقية
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = lang === 'ar' ? 'نادي الكرمة الرياضي — تصوّر تجريبي' : 'Al-Karma SC — Concept'
    try { localStorage.setItem('lang', lang) } catch { /* التخزين غير متاح */ }
  }, [lang])
  return (
    // reducedMotion="user" يوقف الحركة غير الضرورية لمن يفضّل تقليلها
    <MotionConfig reducedMotion="user">
      <Header t={t} lang={lang} onToggle={() => setLang(lang === 'ar' ? 'en' : 'ar')} />
      <main><Hero t={t} lang={lang} /><Stats t={t} /><MatchCentre t={t} /><Standings t={t} lang={lang} /><Team t={t} /><Heritage t={t} /><Supporters t={t} /><News t={t} lang={lang} /><Stories t={t} lang={lang} /><Partners t={t} /></main>
      <Footer t={t} />
    </MotionConfig>
  )
}
