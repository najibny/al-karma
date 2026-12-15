import { useState } from 'react'
import type { Copy, Lang } from '../i18n'
import { news } from '../data/news'
import { Reveal } from './ui'
import { StoryCard, StoryDialog, type OpenItem } from './StoryDialog'

// الأخبار: بطاقات (لا شريحة مكررة) — الفئات العمرية U17 بوسم ذهبي مميز عن أخبار الفريق الأول
export default function News({ t, lang }: { t: Copy; lang: Lang }) {
  const [open, setOpen] = useState<OpenItem | null>(null)
  return (
    <Reveal id="news" className="section news-sec">
      <div className="wrap">
        <header className="sec-head"><h2>{t.news.title}</h2><p className="body">{t.news.lead}</p></header>
        <div className="stories">{news.map((n) => <StoryCard key={n.id} item={n} lang={lang} label={t.news.read} u17={n.kind === 'u17'} anchor={`news-${n.id}`} onOpen={() => setOpen(n)} />)}</div>
        <StoryDialog item={open} lang={lang} t={t} pendingText={t.news.pending} onClose={() => setOpen(null)} />
      </div>
    </Reveal>
  )
}
