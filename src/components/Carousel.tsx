import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useReducedMotion } from 'motion/react'

type Props = { label: string; prev: string; next: string; item: string; of: string; items: ReactNode[]; start?: number; grid?: boolean; firstWide?: boolean; className?: string }

// شريط أفقي قابل للسحب: scroll-snap أصلي (يعمل باللمس ولوحة المفاتيح) + أزرار سابق/تالٍ + مؤشر موضع.
// خاصية grid: على الشاشات العريضة يتحول الشريط إلى شبكة عادية وتختفي أزرار التحكم (انظر index.css)
export default function Carousel({ label, prev, next, item, of, items, start = 0, grid, firstWide, className = '' }: Props) {
  const track = useRef<HTMLUListElement>(null)
  const reduce = useReducedMotion()
  const [i, setI] = useState(start)
  const n = items.length

  // نمرّر الشريط نفسه فقط (scrollBy) لا الصفحة، وبإزاحة مرئية فيعمل في RTL وLTR دون حساب إشارة scrollLeft
  const center = (k: number, smooth: boolean) => {
    const tr = track.current; const li = tr?.children[k] as HTMLElement | undefined
    if (!tr || !li) return
    const a = li.getBoundingClientRect(), b = tr.getBoundingClientRect()
    tr.scrollBy({ left: a.left + a.width / 2 - (b.left + b.width / 2), behavior: smooth && !reduce ? 'smooth' : 'auto' })
  }
  useEffect(() => { center(start, false) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const tr = track.current; if (!tr) return
    let raf = 0
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const b = tr.getBoundingClientRect(), mid = b.left + b.width / 2; let best = 0, d = Infinity
      Array.from(tr.children).forEach((c, k) => { const r = c.getBoundingClientRect(); const dd = Math.abs(r.left + r.width / 2 - mid); if (dd < d) { d = dd; best = k } })
      setI(best) }) }
    tr.addEventListener('scroll', on, { passive: true })
    return () => { tr.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])
  const go = (k: number) => center(Math.min(n - 1, Math.max(0, k)), true)

  return (
    <div className={`car ${grid ? 'car-grid' : ''} ${firstWide ? 'first-wide' : ''} ${className}`}>
      <ul className="car-track" ref={track} tabIndex={0} role="group" aria-roledescription="carousel" aria-label={label}>
        {items.map((it, k) => <li key={k} role="group" aria-roledescription="slide" aria-label={`${k + 1} ${of} ${n}`}>{it}</li>)}
      </ul>
      <div className="car-ctrl">
        <button type="button" className="car-btn" onClick={() => go(i - 1)} disabled={i === 0} aria-label={prev}><ChevronLeft className="flip" size={22} aria-hidden /></button>
        {n <= 5
          ? <div className="car-dots">{items.map((_, k) => <button key={k} type="button" aria-label={`${item} ${k + 1} ${of} ${n}`} aria-current={k === i} onClick={() => go(k)}><i /></button>)}</div>
          : <p className="car-count" aria-live="polite"><b>{i + 1}</b> {of} {n}</p>}
        <button type="button" className="car-btn" onClick={() => go(i + 1)} disabled={i === n - 1} aria-label={next}><ChevronRight className="flip" size={22} aria-hidden /></button>
      </div>
    </div>
  )
}
