import { useState } from 'react'
import type { Copy, Lang } from '../i18n'
import { stories } from '../data/news'
import { Reveal } from './ui'
import { StoryCard, StoryDialog, type OpenItem } from './StoryDialog'

// حكايات النادي: ثلاث بطاقات؛ الثالثة تحمل ادعاءً غير موثّق فتُعلَّم "بانتظار التأكيد" داخل القصة المفتوحة
export default function Stories({ t, lang }: { t: Copy; lang: Lang }) {
  const [open, setOpen] = useState<OpenItem | null>(null)
  return (
    <Reveal id="stories" className="section">
      <div className="wrap">
        <header className="sec-head"><h2>{t.stories.title}</h2><p className="body">{t.stories.lead}</p></header>
        <div className="stories">{stories.map((n) => <StoryCard key={n.id} item={n} lang={lang} label={t.stories.read} onOpen={() => setOpen(n)} />)}</div>
        <StoryDialog item={open} lang={lang} t={t} pendingText={t.news.pending} onClose={() => setOpen(null)} />
      </div>
    </Reveal>
  )
}
