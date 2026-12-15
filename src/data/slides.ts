// شرائح البطل (أربع): المقدمة ثم ثلاثة أخبار من data/news.ts. لإضافة قصة أضف عنصراً هنا؛ الوجهة الاختيارية href تُترك فارغة إن لم توجد وجهة حقيقية
import { news, type L } from './news'
export type Slide = { id: string; src: string; width: number; height: number; alt: L; tag: L; title: L; text: L; kind: 'intro' | 'u17' | 'first'; cta: { href: string; label: L } }
export const slides: Slide[] = [
  // الشريحة الأولى: صورة الفريق الأول 8.jpg (لقطة جماعية أفقية)
  { id: 'intro', src: '/images/8.jpg', width: 2048, height: 1366, kind: 'intro',
    alt: { ar: 'لاعبو الكرمة بالقمصان البرتقالية في صورة جماعية قبل مباراة في دوري نجوم العراق', en: 'Al-Karma players in orange kits lined up for a team photo before an Iraq Stars League match' },
    tag: { ar: 'عن النادي', en: 'THE CLUB' },
    title: { ar: 'نادي الكرمة الرياضي', en: 'Al-Karma Sports Club' },
    text: { ar: 'نادٍ من الأنبار يلعب في دوري نجوم العراق.', en: 'A club from Anbar, competing in the Iraq Stars League.' },
    cta: { href: '#club', label: { ar: 'تعرّف على النادي', en: 'Discover the club' } } },
  ...news.map((n): Slide => ({ id: n.id, src: n.src, width: n.width, height: n.height, alt: n.alt, tag: n.tag, title: n.title, text: n.text, kind: n.kind, cta: { href: `#news-${n.id}`, label: { ar: 'اقرأ الخبر', en: 'Read the story' } } })),
]
