import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import type { Copy, Lang } from '../i18n'
import { slides } from '../data/slides'
import { SLIDE_MS } from '../config'
import { Btn, Img } from './ui'

export default function Hero({ t, lang }: { t: Copy; lang: Lang }) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hold, setHold] = useState(false) // إيقاف مؤقت أثناء المرور/التركيز على أزرار التحكم
  const n = slides.length
  // التشغيل التلقائي: بطيء (7 ثوانٍ)، ويتوقف نهائياً عند أي تفاعل يدوي، وكلياً مع تقليل الحركة
  const auto = playing && !hold && !reduce
  useEffect(() => {
    if (!auto) return
    const id = setTimeout(() => setI((v) => (v + 1) % n), SLIDE_MS)
    return () => clearTimeout(id)
  }, [auto, i, n])
  const manual = (k: number) => { setPlaying(false); setI((k + n) % n) }
  // السحب باللمس: يُحتسب فقط إذا كان أفقياً بوضوح كي لا يمنع تمرير الصفحة عمودياً؛ واتجاه "التالي" يعكس RTL
  const t0 = useRef<[number, number] | null>(null)
  const onEnd = (e: React.TouchEvent) => {
    if (!t0.current) return
    const dx = e.changedTouches[0].clientX - t0.current[0], dy = e.changedTouches[0].clientY - t0.current[1]; t0.current = null
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return
    const rtl = document.documentElement.dir === 'rtl'
    manual(i + ((rtl ? dx > 0 : dx < 0) ? 1 : -1))
  }

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">{t.hero.title}</h1>
      <div className="hero-slides" data-k={slides[i].width / slides[i].height > 1.3 ? 'wide' : 'tall'} style={{ '--ra': slides[i].width / slides[i].height } as React.CSSProperties}
        role="group" aria-roledescription="carousel" aria-label={t.hero.carousel}
        onTouchStart={(e) => { t0.current = [e.touches[0].clientX, e.touches[0].clientY] }} onTouchEnd={onEnd}>
        {slides.map((s, k) => (
          <article key={s.id} className={`slide ${k === i ? 'is-active' : ''}`} role="group" aria-roledescription="slide"
            aria-label={`${t.hero.slide} ${k + 1} ${t.hero.of} ${n}`} aria-hidden={k !== i} inert={k !== i}
            data-fit={s.width / s.height > 1.3 ? 'wide' : 'tall'} style={{ '--ar': `${s.width} / ${s.height}`, '--r': s.width / s.height } as React.CSSProperties}>
            <div className="slide-media">
              <Img src={s.src} width={s.width} height={s.height} alt={s.alt[lang]} missing={t.missing} eager={k === 0} />
            </div>
            {/* النص تحت الصورة دائماً (لا يغطي أي جزء منها): الفئة ← العنوان ← الملخص ← الإجراء */}
            <div className="wrap slide-caption">
              <p className={`tag ${s.kind === 'u17' ? 'cat-u17' : 'cat-first'}`}>{s.tag[lang]}</p>
              <h2>{s.title[lang]}</h2>
              <p className="lead">{s.text[lang]}</p>
              <a className="slide-cta" href={s.cta.href}>{s.cta.label[lang]}<ArrowRight className="flip" size={18} aria-hidden /></a>
            </div>
          </article>
        ))}
      </div>
      <motion.div className="wrap hero-foot" initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <div className="slide-controls" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <button type="button" className="pp" aria-label={t.hero.prev} onClick={() => manual(i - 1)}><ChevronLeft className="flip" size={22} aria-hidden /></button>
          <div className="dots">
            {slides.map((s, k) => (
              <button key={s.id} type="button" className="dot" aria-label={`${t.hero.goTo} ${k + 1} ${t.hero.of} ${n}`} aria-current={k === i} onClick={() => manual(k)}>
                <span className={`bar ${k === i ? 'on' : ''} ${k === i && auto ? 'run' : ''}`} key={k === i ? `r${i}` : s.id} />
              </button>
            ))}
          </div>
          <button type="button" className="pp" aria-label={t.hero.next} onClick={() => manual(i + 1)}><ChevronRight className="flip" size={22} aria-hidden /></button>
          <button type="button" className="pp pp-play" aria-label={playing ? t.hero.pause : t.hero.play} onClick={() => setPlaying(!playing)}>
            {playing && !reduce ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </div>
        <div className="btn-row">
          <Btn href="#matches" icon={<ArrowRight size={18} />}>{t.hero.primary}</Btn>
          <Btn href="#team" variant="ghost">{t.hero.secondary}</Btn>
        </div>
      </motion.div>
    </section>
  )
}
