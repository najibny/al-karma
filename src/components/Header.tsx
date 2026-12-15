import { useEffect, useRef, useState } from 'react'
import { Menu, X, Languages, ChevronDown } from 'lucide-react'
import type { Copy, Lang } from '../i18n'
import { nav, type NavLeaf } from '../nav'
import { Img } from './ui'

// الترويسة ثابتة (fixed) فلا يحدث قفز في التخطيط عند تحوّلها إلى شريط كحلي بعد التمرير
export default function Header({ t, lang, onToggle }: { t: Copy; lang: Lang; onToggle: () => void }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [group, setGroup] = useState<number | null>(null)
  const [active, setActive] = useState('home')
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setGroup(null) } }
    // إغلاق القوائم المنسدلة عند النقر خارج الترويسة
    const onDown = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setGroup(null) }
    // تحديد القسم النشط أثناء التمرير لإبراز رابطه في التنقل
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }), { rootMargin: '-35% 0px -60% 0px' })
    ;['home', 'club', 'matches', 'standings', 'team', 'supporters', 'news', 'stories', 'partners'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('keydown', onKey); window.addEventListener('pointerdown', onDown)
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown) }
  }, [])
  const close = () => { setOpen(false); setGroup(null) }
  // العناصر غير المتاحة بعد: نص معطّل بشارة "قريباً" وليس رابطاً مخادعاً
  const leaf = (i: NavLeaf) => i.href
    ? <a href={i.href} onClick={close} className={active === i.href.slice(1) ? 'is-active' : undefined} aria-current={active === i.href.slice(1) ? 'location' : undefined}>{t.nav[i.key]}</a>
    : <span className="soon-item" aria-disabled="true">{t.nav[i.key]}<small>{t.soon}</small></span>
  return (
    <header ref={ref} className={`site-header ${solid || open ? 'is-solid' : ''}`}>
      <div className="wrap header-row">
        <a href="#home" className="brand">
          <Img src="/images/0.png" alt={t.crestAlt} missing="QJ" className="brand-crest" width={48} height={48} eager />
          <span className="brand-text"><strong>{t.short}</strong><small>{t.city}</small></span>
        </a>
        <nav aria-label={t.mainNav} className="nav-desktop">
          <ul className="nav-bar">
            {nav.map((e, idx) => (
              <li key={e.key} className="nav-li">
                {e.children ? (<>
                  <button type="button" className={`nav-trigger ${e.children.some((c) => c.href?.slice(1) === active) ? 'is-active' : ''}`} aria-expanded={group === idx} aria-controls={`mega-${idx}`} onClick={() => setGroup(group === idx ? null : idx)}>
                    {t.nav[e.key]}<ChevronDown size={15} aria-hidden />
                  </button>
                  {/* القوائم الأخيرة تُحاذى لنهاية السطر كي لا تخرج من الشاشة */}
                  <ul id={`mega-${idx}`} className={`mega ${idx >= 3 ? 'mega-end' : ''}`} hidden={group !== idx}>
                    {e.children.map((c) => <li key={c.key}>{leaf(c)}</li>)}
                  </ul></>) : leaf(e)}
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <button type="button" className="lang-btn" onClick={onToggle} aria-label={t.switchLabel} lang={lang === 'ar' ? 'en' : 'ar'}>
            <Languages size={16} aria-hidden />{t.switchTo}
          </button>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? t.closeMenu : t.openMenu} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {/* قائمة الجوال: مجموعات قابلة للطي بعناصر details الأصلية (لوحة مفاتيح وقارئ شاشة دون جافاسكربت إضافي) */}
      <nav id="mobile-nav" aria-label={t.mainNav} className="nav-mobile" hidden={!open}>
        <div className="wrap mobile-scroll">
          {nav.map((e) => e.children ? (
            <details key={e.key} className="m-group">
              <summary>{t.nav[e.key]}<ChevronDown size={18} aria-hidden /></summary>
              <ul>{e.children.map((c) => <li key={c.key}>{leaf(c)}</li>)}</ul>
            </details>
          ) : <div key={e.key} className="m-link">{leaf(e)}</div>)}
        </div>
      </nav>
    </header>
  )
}
