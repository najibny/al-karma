import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { motion } from 'motion/react'
import type { Copy, Lang } from '../i18n'
import type { Item } from '../data/news'
import { Img } from './ui'

export type OpenItem = Item & { pending?: boolean }

// بطاقة قصة: زر كامل البطاقة (لمس ولوحة مفاتيح) يفتح نافذة بالملخص المقدَّم فقط
export function StoryCard({ item, lang, label, onOpen, u17, anchor }: { item: OpenItem; lang: Lang; label: string; onOpen: () => void; u17?: boolean; anchor?: string }) {
  // الصور الأقرب للعمودية تُعرض كاملة (contain) كي لا تُقص بيانات المباراة؛ والأفقية تُقص قصاً خفيفاً (cover)
  const tall = item.width / item.height < 1.1
  return (
    <motion.article id={anchor} className="story" initial={{ opacity: 0.55, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
      <figure><Img src={item.src} alt={item.alt[lang]} missing="" width={item.width} height={item.height} className={`story-img ${tall ? 'fit-contain' : ''}`} /></figure>
      <div className="story-body">
        <span className={`tag ${u17 ? 'cat-u17' : 'cat-first'}`}>{item.tag[lang]}</span>
        {/* الزر داخل العنوان ويمتد ::after على كامل البطاقة: هدف لمس كبير وعنوان دلالي صحيح */}
        <h3><button type="button" className="story-btn" onClick={onOpen} aria-haspopup="dialog">{item.title[lang]}</button></h3>
        <p className="body">{item.text[lang]}</p>
        <span className="read" aria-hidden>{label}</span>
      </div>
    </motion.article>
  )
}

// نافذة <dialog> الأصلية: تُغلق بـ Escape وبزر إغلاق كبير، وتُظهر نص الملخص فقط (بلا مقال مختلق)
export function StoryDialog({ item, lang, t, pendingText, onClose }: { item: OpenItem | null; lang: Lang; t: Copy; pendingText: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const d = ref.current; if (!d) return; if (item && !d.open) d.showModal(); if (!item && d.open) d.close() }, [item])
  return (
    <dialog ref={ref} className="story-dialog" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose() }} aria-labelledby="sd-title">
      {item && (
        <div className="sd-inner">
          <button type="button" className="sd-close" onClick={onClose} aria-label={t.news.close}><X size={22} aria-hidden /></button>
          <Img src={item.src} alt={item.alt[lang]} missing="" width={item.width} height={item.height} className="sd-img" />
          <p className={`tag ${item.kind === 'u17' ? 'cat-u17' : 'cat-first'}`}>{item.tag[lang]}</p>
          <h3 id="sd-title">{item.title[lang]}</h3>
          <p className="sd-text">{item.text[lang]}</p>
          <p className="sd-pending">{item.pending ? t.stories.pendingThird : pendingText}</p>
        </div>
      )}
    </dialog>
  )
}
